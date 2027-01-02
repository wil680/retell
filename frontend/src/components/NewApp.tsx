import { createApp } from "../api";
import { getText } from "../form";
import { integrations } from "../integrations";
import type { App } from "../types";
import { FormModal } from "./FormModal";

export function NewApp({ onCreated }: { onCreated: (app: App) => void }) {
  async function create(data: FormData) {
    onCreated(
      await createApp({
        name: getText(data, "name"),
        sentry: getText(data, "sentry"),
        github: getText(data, "github"),
        gitlab: getText(data, "gitlab"),
      }),
    );
  }

  return (
    <FormModal
      title="Add app"
      openLabel="Add app"
      submitLabel="Add app"
      onSubmit={create}
    >
      <label className="form-wide">
        <span>
          App name <span aria-hidden="true">*</span>
        </span>
        <input name="name" placeholder="checkout-api" required />
      </label>
      {integrations.map(({ key, label, placeholder }) => (
        <label key={key}>
          {label}
          <input name={key} placeholder={placeholder} spellCheck={false} />
        </label>
      ))}
    </FormModal>
  );
}
