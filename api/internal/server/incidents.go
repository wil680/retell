package server

import (
	"errors"
	"net/http"
	"time"

	"github.com/go-chi/chi/v5"
	"github.com/google/uuid"
	"github.com/jackc/pgx/v5"

	"github.com/wil680/retell/api/internal/store"
)

func (s *Server) handleCreateIncident(w http.ResponseWriter, r *http.Request) {
	var input struct {
		Title string `json:"title"`
		App string 	`json:"app"`
		StartedAt *time.Time `json:"started_at"`
	}

	err := decodeJSON(r, &input)
	if err != nil {
		writeError(w, http.StatusBadRequest, "invalid JSON")
		return
	}

	// Manually creating incidents check
	if input.Title == "" {
		writeError(w, http.StatusBadRequest, "title is required")
		return
	}
	if input.App == "" {
		writeError(w, http.StatusBadRequest, "app is required")
		return
	}

	incident, err := s.queries.CreateIncident(r.Context(), store.CreateIncidentParams{
		ID: uuid.New(),
		Title: input.Title,
		App: input.App,
		StartedAt: input.StartedAt,
	})
	if err != nil { 
		writeServerError(w, http.StatusInternalServerError, "could not create incident", err)
		return
	}

	writeJSON(w, http.StatusCreated, incident)
}

func (s *Server) handleUpdateIncident(w http.ResponseWriter, r *http.Request) {
	// Use pointers to differentiate between empty title and unedited title
	var input struct {
		Title *string `json:"title"`
		App *string `json:"app"`
		ResolvedAt *time.Time `json:"resolved_at"`
		Fix *string `json:"fix"`
	}

	incidentID, err := uuid.Parse(chi.URLParam(r, "id"))
	if err != nil {
		writeError(w, http.StatusBadRequest, "invalid incident ID")
		return
	}

	err = decodeJSON(r, &input)
	if err != nil {
		writeError(w, http.StatusBadRequest, "invalid JSON")
		return
	}

	// If title and app are overwritten with ""
	if input.Title != nil && *input.Title == "" {
		writeError(w, http.StatusBadRequest, "title is required")
		return
	}
	if input.App != nil && *input.App == "" {
		writeError(w, http.StatusBadRequest, "app is required")
		return
	}

	incident, err := s.queries.UpdateIncident(r.Context(), store.UpdateIncidentParams{
		ID: incidentID,
		Title: input.Title,
		App: input.App,
		ResolvedAt: input.ResolvedAt,
		Fix: input.Fix,
	})
	if errors.Is(err, pgx.ErrNoRows) {
		writeError(w, http.StatusNotFound, "incident not found")
		return
	}
	if err != nil {
		writeServerError(w, http.StatusInternalServerError, "could not update incident", err)
		return
	}
	
	writeJSON(w, http.StatusOK, incident)
}

func (s *Server) handleListIncidents(w http.ResponseWriter, r *http.Request) {
	incidents, err := s.queries.ListIncidents(r.Context())
	if err != nil {
		writeServerError(w, http.StatusInternalServerError, "could not list incidents", err)
		return
	}

	writeJSON(w, http.StatusOK, incidents)
}

func (s *Server) handleGetIncident(w http.ResponseWriter, r *http.Request) {
	incidentID, err := uuid.Parse(chi.URLParam(r, "id"))
	if err != nil {
		writeError(w, http.StatusBadRequest, "invalid incident ID")
		return
	}

	incident, err := s.queries.GetIncident(r.Context(), incidentID)
	if errors.Is(err, pgx.ErrNoRows) {
		writeError(w, http.StatusNotFound, "incident not found")
		return
	}
	if err != nil {
		writeServerError(w, http.StatusInternalServerError, "could not get incident", err)
		return
	}

	writeJSON(w, http.StatusOK, incident)
}

func (s *Server) handleListIncidentEvents(w http.ResponseWriter, r *http.Request) {
	incidentID, err := uuid.Parse(chi.URLParam(r, "id"))
	if err != nil {
		writeError(w, http.StatusBadRequest, "invalid incident ID")
		return
	}

	events, err := s.queries.ListIncidentEvents(r.Context(), incidentID)
	if err != nil {
		writeServerError(w, http.StatusInternalServerError, "could not list events", err)
		return
	}

	writeJSON(w, http.StatusOK, events)
}

