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

	"github.com/google/uuid"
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

	if webhook.Action == "created" {
		err = s.createSentryIncident(r.Context(), webhook.Data.Issue)
		if err != nil && !isDuplicate(err) {
			log.Printf("save sentry issue: %v", err)
			writeError(w, http.StatusInternalServerError, "could not save issue")
			return
		}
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

	incident, err := queries.CreateIncident(ctx, store.CreateIncidentParams{
		ID:        uuid.New(),
		Title:     issue.Title,
		App:       issue.Project.Slug,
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