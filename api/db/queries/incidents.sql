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
SELECT * FROM incidents
ORDER BY started_at DESC;

-- name: GetIncident :one
SELECT * FROM incidents
WHERE id = $1;