import { type SubmitEvent, useRef, useState } from "react";
import { useNavigate } from "react-router";
import { createIncident } from "../api";
import { Modal } from "./Modal";
import "./NewIncident.css";

export function NewIncident({ apps }: { apps: string[] }) {
  const navigate = useNavigate();
  const modal = useRef<HTMLDialogElement>(null);
  const form = useRef<HTMLFormElement>(null);
  const appInput = useRef<HTMLInputElement>(null);
  const [error, setError] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  function open() {
    modal.current?.showModal();
    appInput.current?.focus();
  }

  function cancel() {
    form.current?.reset();
    setError("");
    modal.current?.close();
  }

  async function submit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const startedAt = String(data.get("started_at"));

    setError("");
    setIsSaving(true);
    try {
      const incident = await createIncident({
        title: String(data.get("title")).trim(),
        app: String(data.get("app")).trim(),
        started_at: startedAt ? new Date(startedAt).toISOString() : undefined,
      });
      navigate(`/incidents/${incident.id}`);
    } catch (error) {
      const reason = error instanceof Error ? error.message : "unknown error";
      setError(`Not saved: ${reason}`);
      setIsSaving(false);
    }
  }

  return (
    <>
      <button type="button" className="button" onClick={open}>
        New incident
      </button>
      <Modal
        ref={modal}
        title="New incident"
        footer={
          <>
            <button
              type="button"
              className="button button-secondary"
              onClick={cancel}
            >
              Cancel
            </button>
            <button
              type="submit"
              form="new-incident"
              className="button"
              disabled={isSaving}
            >
              {isSaving ? "Creating..." : "Create incident"}
            </button>
          </>
        }
      >
        <form
          ref={form}
          id="new-incident"
          className="new-incident"
          autoComplete="off"
          onSubmit={submit}
        >
          <label>
            <span>
              App <span aria-hidden="true">*</span>
            </span>
            <input
              ref={appInput}
              name="app"
              list="apps"
              placeholder="checkout-api"
              required
            />
          </label>
          <datalist id="apps">
            {apps.map((app) => (
              <option key={app} value={app} />
            ))}
          </datalist>
          <label>
            Started at
            <input
              name="started_at"
              type="datetime-local"
              aria-describedby="started-at-hint"
            />
            <small id="started-at-hint">Leave empty to use the current time</small>
          </label>
          <label className="new-incident-title">
            <span>
              Title <span aria-hidden="true">*</span>
            </span>
            <input
              name="title"
              placeholder="What's going wrong?"
              required
            />
          </label>
          {error && <p role="alert">{error}</p>}
        </form>
      </Modal>
    </>
  );
}
