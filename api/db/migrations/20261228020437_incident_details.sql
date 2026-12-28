-- +goose Up
ALTER TABLE incidents RENAME COLUMN created_at TO started_at;

ALTER TABLE incidents
    ADD COLUMN app TEXT NOT NULL DEFAULT 'unknown',
    ADD COLUMN resolved_at TIMESTAMPTZ,
    ADD COLUMN fix TEXT;

ALTER TABLE incidents ALTER COLUMN app DROP DEFAULT;

-- +goose Down
ALTER TABLE incidents
    DROP COLUMN app,
    DROP COLUMN resolved_at,
    DROP COLUMN fix;

ALTER TABLE incidents RENAME COLUMN started_at TO created_at;