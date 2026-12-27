package server

import (
	"encoding/json"
	"net/http"

	"github.com/google/uuid"

	"github.com/wil680/retell/api/internal/store"
)

func (s *Server) handleCreateIncident(w http.ResponseWriter, r *http.Request) {
	var input struct {
		Title string `json:"title"`
	}
	err := json.NewDecoder(r.Body).Decode(&input)
	if err != nil {
		writeError(w, http.StatusBadRequest, "invalid JSON")
		return
	}

	if input.Title == "" {
		writeError(w, http.StatusBadRequest, "title is required")
		return
	}

	incident, err := s.queries.CreateIncident(r.Context(), store.CreateIncidentParams{
		ID: uuid.New(),
		Title: input.Title,
	})
	if err != nil { 
		writeError(w, http.StatusInternalServerError, "could not create incident")
		return
	}

	writeJSON(w, http.StatusCreated, incident)
}

func (s *Server) handleListIncidentEvents(w http.ResponseWriter, r *http.Request) {
	
}