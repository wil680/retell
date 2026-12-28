-- name: CreateIncident :one
INSERT INTO incidents (id, title, app)
VALUES ($1, $2, $3)
RETURNING *;

-- name: ListIncidents :many
SELECT * FROM incidents
ORDER BY started_at DESC;

-- name: GetIncident :one
SELECT * FROM incidents
WHERE id = $1;

-- name: CreateEvent :one
INSERT INTO events (id, incident_id, source, title, occurred_at)
VALUES ($1, $2, $3, $4, $5)
RETURNING *;

-- name: ListIncidentEvents :many
SELECT * FROM events
WHERE incident_id = $1
ORDER BY occurred_at;