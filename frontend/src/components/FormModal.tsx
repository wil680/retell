import { type ReactNode, type SubmitEvent, useId, useRef, useState } from "react";
import "./FormModal.css";
import { Modal } from "./Modal";

type FormModalProps = {
  title: string;
  openLabel: string;
  submitLabel: string;
  onSubmit: (data: FormData) => Promise<void>;
  children: ReactNode;
};

export function FormModal({
  title,
  openLabel,
  submitLabel,
  onSubmit,
  children,
}: FormModalProps) {
  const formId = useId();
  const modal = useRef<HTMLDialogElement>(null);
  const form = useRef<HTMLFormElement>(null);
  const [error, setError] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  function open() {
    modal.current?.showModal();
    form.current?.querySelector("input")?.focus();
  }

  function clearAndClose() {
    form.current?.reset();
    setError("");
    modal.current?.close();
  }

  async function submit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);

    setError("");
    setIsSaving(true);
    try {
      await onSubmit(data);
      clearAndClose();
    } catch (error) {
      const reason = error instanceof Error ? error.message : "unknown error";
      setError(`Not saved: ${reason}`);
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <>
      <button type="button" className="button" onClick={open}>
        {openLabel}
      </button>
      <Modal
        ref={modal}
        title={title}
        footer={
          <>
            <button
              type="button"
              className="button button-secondary"
              onClick={clearAndClose}
            >
              Cancel
            </button>
            <button
              type="submit"
              form={formId}
              className="button"
              disabled={isSaving}
            >
              {isSaving ? "Saving..." : submitLabel}
            </button>
          </>
        }
      >
        <form
          ref={form}
          id={formId}
          className="form"
          autoComplete="off"
          onSubmit={submit}
        >
          {children}
          {error && <p role="alert">{error}</p>}
        </form>
      </Modal>
    </>
  );
}
