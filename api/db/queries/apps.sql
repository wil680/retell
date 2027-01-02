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

-- name: UpdateApp :one
UPDATE apps
SET sentry = NULLIF(COALESCE(sqlc.narg(sentry), sentry), ''),
    github = NULLIF(COALESCE(sqlc.narg(github), github), ''),
    gitlab = NULLIF(COALESCE(sqlc.narg(gitlab), gitlab), '')
WHERE id = sqlc.arg(id)
RETURNING *;
