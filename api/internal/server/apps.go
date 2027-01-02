package server

import (
	"net/http"

	"github.com/google/uuid"

	"github.com/wil680/retell/api/internal/store"
)

func (s *Server) handleListApps(w http.ResponseWriter, r *http.Request) {
	apps, err := s.queries.ListApps(r.Context())
	if err != nil {
		writeServerError(w, http.StatusInternalServerError, "could not list apps", err)
		return
	}

	writeJSON(w, http.StatusOK, apps)
}

func (s *Server) handleCreateApp(w http.ResponseWriter, r *http.Request) {
	var input struct {
		Name   string `json:"name"`
		Sentry string `json:"sentry"`
		Github string `json:"github"`
		Gitlab string `json:"gitlab"`
	}

	err := decodeJSON(r, &input)
	if err != nil {
		writeError(w, http.StatusBadRequest, "invalid JSON")
		return
	}

	if input.Name == "" {
		writeError(w, http.StatusBadRequest, "name is required")
		return
	}

	app, err := s.queries.CreateApp(r.Context(), store.CreateAppParams{
		ID:     uuid.New(),
		Name:   input.Name,
		Sentry: input.Sentry,
		Github: input.Github,
		Gitlab: input.Gitlab,
	})
	if isDuplicate(err) {
		writeError(w, http.StatusConflict, "that name is already used")
		return
	}
	if err != nil {
		writeServerError(w, http.StatusInternalServerError, "could not create app", err)
		return
	}

	writeJSON(w, http.StatusCreated, app)
}
