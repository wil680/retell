-- name: CreateApp :one
INSERT INTO apps (id, name, sentry, github, gitlab)
VALUES (
    sqlc.arg(id),
    sqlc.arg(name),
    NULLIF(sqlc.arg(sentry)::text, ''),
    NULLIF(sqlc.arg(github)::text, ''),
    NULLIF(sqlc.arg(gitlab)::text, '')
)
RETURNING *;

-- name: ListApps :many
SELECT * FROM apps
ORDER BY name;
