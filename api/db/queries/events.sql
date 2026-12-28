-- name: CreateEvent :one
INSERT INTO events (id, incident_id, source, title, occurred_at)
VALUES ($1, $2, $3, $4, $5)
RETURNING *;

-- name: ListIncidentEvents :many
SELECT * FROM events
WHERE incident_id = $1
ORDER BY occurred_at;