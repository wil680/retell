-- +goose Up
CREATE TABLE alerts (
    id  UUID PRIMARY KEY,
    source  TEXT NOT NULL,
    title   TEXT NOT NULL,
    url TEXT
);
-- +goose Down
DROP TABLE alerts;