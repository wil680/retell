-- name: CreateAlert :one
INSERT INTO alerts (id, source, title, url)
VALUES ($1, $2, $3, $4)
RETURNING *;

-- name: GetAlert :one
SELECT * FROM alerts WHERE id = $1;