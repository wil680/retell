import { type FocusEvent, useState } from "react";
import { updateApp } from "../api";
import type { integrations } from "../integrations";
import type { App } from "../types";

type AppInputProps = {
  app: App;
  integration: (typeof integrations)[number];
};

export function AppInput({ app, integration }: AppInputProps) {
  const { key, label, placeholder } = integration;
  const [saved, setSaved] = useState(app[key] ?? "");
  const [error, setError] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  async function save(event: FocusEvent<HTMLInputElement>) {
    const value = event.currentTarget.value.trim();
    event.currentTarget.value = value;
    if (isSaving) return;

    setError("");
    if (value === saved) return;

    setIsSaving(true);
    try {
      await updateApp(app.id, { [key]: value });
      setSaved(value);
    } catch (error) {
      setError(error instanceof Error ? error.message : "could not save");
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <div className="app-field">
      <input
        className="app-input"
        name={key}
        defaultValue={saved}
        placeholder={placeholder}
        aria-label={`${label} for ${app.name}`}
        aria-invalid={error !== ""}
        autoComplete="off"
        spellCheck={false}
        readOnly={isSaving}
        onBlur={save}
      />
      {error && (
        <p className="app-input-error" role="alert" title={error}>
          {error}
        </p>
      )}
    </div>
  );
}
