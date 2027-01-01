-- name: CreateEvent :one
INSERT INTO events (id, incident_id, source, title, occurred_at, external_id, url)
VALUES ($1, $2, $3, $4, $5, $6, $7)
RETURNING *;

-- name: ListIncidentEvents :many
SELECT * FROM events
WHERE incident_id = $1
ORDER BY occurred_at;

-- name: GetEventBySource :one
SELECT * FROM events
WHERE source = $1 AND external_id = $2;