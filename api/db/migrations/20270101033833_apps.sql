-- +goose Up
CREATE TABLE apps (
    id UUID PRIMARY KEY, 
    name TEXT NOT NULL UNIQUE,
    sentry TEXT UNIQUE,
    github TEXT,
    gitlab TEXT
);

INSERT INTO apps (id, name)
SELECT gen_random_uuid(), app
FROM (SELECT DISTINCT app FROM incidents) AS names;

-- +goose Down
DROP TABLE apps;