-- +goose Up
CREATE TABLE incidents (
    id UUID PRIMARY KEY,
    title TEXT NOT NULL
);

CREATE TABLE events (
    id UUID PRIMARY KEY,
    incident_id UUID NOT NULL REFERENCES INCIDENTS(id),
    source TEXT NOT NULL,
    title TEXT NOT NULL,
    occurred_at TIMESTAMPTZ NOT NULL
);

CREATE INDEX idx_events_incident_time ON events (incident_id, occurred_at);

-- +goose Down
DROP TABLE events;
DROP TABLE incidents;