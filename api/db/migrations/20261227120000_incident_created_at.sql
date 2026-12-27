-- +goose Up
ALTER TABLE incidents ADD COLUMN created_at TIMESTAMPTZ NOT NULL DEFAULT now();

-- +goose Down
ALTER TABLE incidents DROP COLUMN created_at;
