-- +goose Up
ALERT TABLE incidents
    ADD COLUMNS app TEXT NOT NULL DEFAULT 'unknown',
    ADD COLUMN started_at TIMESTAMPTZ NOT NULL default now(), 
    ADD COLUMN resolved_at TIMESTAMPTZ,
    ADD COLUMN fix text;

UPDATE incidents SET started_at = created_at

-- +goose Down
ALERT TABLE incidents
    DROP COLUMNS app,
    DROP COLUMN started_at, 
    DROP COLUMN resolved_at,
    DROP COLUMN fix;
