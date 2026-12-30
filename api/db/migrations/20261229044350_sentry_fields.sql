-- +goose Up
ALTER TABLE events
    ADD COLUMN external_id TEXT,
    ADD COLUMN url TEXT,
    ADD CONSTRAINT incidents_source_external_id_key UNIQUE (source, external_id);

-- +goose Down
ALTER TABLE events
    DROP COLUMN external_id,
    DROP COLUMN url;