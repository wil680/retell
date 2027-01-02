package server

import (
	"context"
	"crypto/hmac"
	"crypto/sha256"
	"encoding/hex"
	"errors"
	"io"
	"log"
	"net/http"
	"time"

	"github.com/google/uuid"
	"github.com/jackc/pgx/v5"
	"github.com/jackc/pgx/v5/pgconn"
	"github.com/wil680/retell/api/internal/sentry"
	"github.com/wil680/retell/api/internal/store"
)

func (s *Server) handleSentryWebhook(w http.ResponseWriter, r *http.Request) {
	// Ready body max 1 MB
	body, err := io.ReadAll(http.MaxBytesReader(w, r.Body, 1<<20))
	if err != nil {
		writeError(w, http.StatusBadRequest, "invalid body")
		return
	}

	// Check sentry signature
	if !validSignature(body, r.Header.Get("Sentry-Hook-Signature"), s.sentrySecret) {
		writeError(w, http.StatusUnauthorized, "invalid signature")
		return
	}

	if r.Header.Get("Sentry-Hook-Resource") != "issue" {
		writeStatus(w, http.StatusOK)
		return
	}

	webhook, err := sentry.ParseWebhook(body)
	if err != nil {
		writeError(w, http.StatusBadRequest, "could not parse body")
		return
	}

	switch webhook.Action {
	case "created":
		err = s.createSentryIncident(r.Context(), webhook.Data.Issue)
		if isDuplicate(err) {
			err = nil
		}
	case "resolved":
		err = s.resolveSentryIncident(r.Context(), webhook.Data.Issue)
	default:
		log.Printf("ignored sentry issue %s: %s", webhook.Action, webhook.Data.Issue.ID)
	}
	if err != nil {
		log.Printf("handle sentry issue %s: %v", webhook.Action, err)
		writeError(w, http.StatusInternalServerError, "could not save issue")
		return
	}

	writeStatus(w, http.StatusOK)
}

func (s *Server) createSentryIncident(ctx context.Context, issue sentry.Issue) error {
	// Use db transaction to ensure both inserts are successful 
	tx, err := s.pool.Begin(ctx)
	if err != nil {
		return err
	}
	defer tx.Rollback(ctx)

	queries := s.queries.WithTx(tx)

	appName, err := findOrCreateSentryApp(ctx, queries, issue.Project.Slug)
	if err != nil {
		return err
	}

	incident, err := queries.CreateIncident(ctx, store.CreateIncidentParams{
		ID:        uuid.New(),
		Title:     issue.Title,
		App:       appName,
		StartedAt: &issue.FirstSeen,
	})
	if err != nil {
		return err
	}

	_, err = queries.CreateEvent(ctx, store.CreateEventParams{
		ID:         uuid.New(),
		IncidentID: incident.ID,
		Source:     "sentry",
		Title:      issue.Title,
		OccurredAt: issue.FirstSeen,
		ExternalID: &issue.ID,
		Url:        &issue.URL,
	})
	if err != nil {
		return err
	}

	return tx.Commit(ctx)
}

func findOrCreateSentryApp(ctx context.Context, queries *store.Queries, project string) (string, error) {
	app, err := queries.GetAppBySentryProject(ctx, project)
	if errors.Is(err, pgx.ErrNoRows) {
		err = queries.CreateAppFromSentry(ctx, store.CreateAppFromSentryParams{
			ID:      uuid.New(),
			Project: project,
		})
		return project, err
	}
	if err != nil {
		return "", err
	}

	return app.Name, nil
}

func (s *Server) resolveSentryIncident(ctx context.Context, issue sentry.Issue) error {
	event, err := s.queries.GetEventBySource(ctx, store.GetEventBySourceParams{
		Source:     "sentry",
		ExternalID: &issue.ID,
	})
	if errors.Is(err, pgx.ErrNoRows) {
		log.Printf("no incident for sentry issue %s", issue.ID)
		return nil
	}
	if err != nil {
		return err
	}

	incident, err := s.queries.GetIncident(ctx, event.IncidentID)
	if err != nil {
		return err
	}
	if incident.ResolvedAt != nil {
		return nil
	}

	now := time.Now()
	_, err = s.queries.UpdateIncident(ctx, store.UpdateIncidentParams{
		ID:         incident.ID,
		ResolvedAt: &now,
	})
	return err
}

func isDuplicate(err error) bool {
	var pgErr *pgconn.PgError
	return errors.As(err, &pgErr) && pgErr.Code == "23505"
}

func validSignature(body []byte, signature, secret string) bool {
	mac := hmac.New(sha256.New, []byte(secret))
	mac.Write(body)
	expected := hex.EncodeToString(mac.Sum(nil))

	return hmac.Equal([]byte(expected), []byte(signature))
}