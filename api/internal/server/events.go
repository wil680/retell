package server

import (
	"net/http"
	"time"

	"github.com/go-chi/chi/v5"
	"github.com/google/uuid"
	"github.com/wil680/retell/api/internal/store"
)

func (s *Server) handleCreateEvent(w http.ResponseWriter, r *http.Request) {
	var input struct {
		OccurredAt time.Time `json:"occurred_at"`
		Source string `json:"source"`
		Title string `json:"title"`
	}
	
	// Check for valid incident ID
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

	if input.Source == "" || input.Title == "" || input.OccurredAt.IsZero() {
		writeError(w, http.StatusBadRequest, "invalid source, title, or occurrence time")
		return
	}

	event, err := s.queries.CreateEvent(r.Context(), store.CreateEventParams{
		ID: uuid.New(),
		IncidentID: incidentID,
		Source: input.Source,
		Title: input.Title,
		OccurredAt: input.OccurredAt,
	})
	if err != nil {
		writeServerError(w, http.StatusInternalServerError, "could not create event", err)
		return
	}

	writeJSON(w, http.StatusCreated, event)
}