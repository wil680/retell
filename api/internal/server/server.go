package server

import (
	"context"
	"encoding/json"
	"net/http"
	"time"

	"github.com/go-chi/chi/v5"
	"github.com/go-chi/chi/v5/middleware"
	"github.com/go-chi/cors"
	"github.com/jackc/pgx/v5/pgxpool"
	"github.com/wil680/retell/api/internal/store"
)

type Server struct {
	pool *pgxpool.Pool
	queries *store.Queries
}

func New(pool *pgxpool.Pool) http.Handler {
	queries := store.New(pool)
	server := &Server{pool: pool, queries: queries}

	router := chi.NewRouter()
	router.Use(
		middleware.Logger, 
		middleware.Recoverer, 
		cors.Handler(cors.Options{
			AllowedOrigins: []string{"http://localhost:5173"},
			AllowedMethods: []string{"GET", "POST", "PATCH", "DELETE"},
			AllowedHeaders: []string{"Content-Type"},
		}),
	)

	router.Get("/healthz", server.handleHealth)

	router.Get("/incidents", server.handleListIncidents)
	router.Get("/incidents/{id}", server.handleGetIncident)
	router.Get("/incidents/{id}/events", server.handleListIncidentEvents)

	router.Post("/incidents/{id}/events", server.handleCreateEvent)
	router.Post("/incidents", server.handleCreateIncident)
	
	return router
}

func (s *Server) handleHealth(w http.ResponseWriter, r *http.Request) {
	ctx, cancel := context.WithTimeout(r.Context(), time.Second*2)
	defer cancel()

	err := s.pool.Ping(ctx)

	if err != nil {
		writeError(w, http.StatusServiceUnavailable, "database unavailable")
		return
	}

	writeJSON(w, http.StatusOK, map[string]string{"status": "ok"})
}

func writeError(w http.ResponseWriter, status int, message string) {
	writeJSON(w, status, map[string]string{"error": message})
}

func writeJSON(w http.ResponseWriter, status int, v any) {
	w.Header().Set("Content-Type", "application/json")
	w.WriteHeader(status)
	json.NewEncoder(w).Encode(v)
}

func decodeJSON(r *http.Request, input any) error {
	return json.NewDecoder(r.Body).Decode(input)
}