-- name: CreateIncident :one
INSERT INTO incidents (id, title, app, started_at)
VALUES (
    sqlc.arg(id),
    sqlc.arg(title),
    sqlc.arg(app),
    COALESCE(sqlc.narg(started_at)::timestamptz, now())
)
RETURNING *;

-- name: UpdateIncident :one
UPDATE incidents
SET title = COALESCE(sqlc.narg(title), title),
    app = COALESCE(sqlc.narg(app), app),
    resolved_at = COALESCE(sqlc.narg(resolved_at), resolved_at),
    fix = COALESCE(sqlc.narg(fix), fix)
WHERE id = sqlc.arg(id)
RETURNING *;

-- name: ListIncidents :many
SELECT
    incidents.*,
    (SELECT COUNT(*) FROM events WHERE events.incident_id = incidents.id) AS event_count,
    COALESCE((
        SELECT events.title FROM events
        WHERE events.incident_id = incidents.id
        ORDER BY events.occurred_at DESC
        LIMIT 1
    ), '')::text AS last_event_title
FROM incidents
ORDER BY incidents.started_at DESC;

-- name: GetIncident :one
SELECT * FROM incidents
WHERE id = $1;