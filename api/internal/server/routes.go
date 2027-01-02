package server

import "github.com/go-chi/chi/v5"

func (server *Server) routes(router chi.Router) {
	router.Get("/healthz", server.handleHealth)

	router.Get("/incidents", server.handleListIncidents)
	router.Get("/incidents/{id}", server.handleGetIncident)
	router.Get("/incidents/{id}/events", server.handleListIncidentEvents)
	router.Get("/apps", server.handleListApps)

	router.Post("/incidents/{id}/events", server.handleCreateEvent)
	router.Post("/incidents", server.handleCreateIncident)
	router.Post("/webhooks/sentry", server.handleSentryWebhook)
	router.Post("/apps", server.handleCreateApp)

	router.Patch("/incidents/{id}", server.handleUpdateIncident)
	router.Patch("/apps/{id}", server.handleUpdateApp)
}