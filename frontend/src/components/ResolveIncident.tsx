import { updateIncident } from "../api";
import { getText, getTime } from "../form";
import type { Incident } from "../types";
import { FormModal } from "./FormModal";
import { TimeField } from "./TimeField";

type ResolveIncidentProps = {
  incident: Incident;
  onResolved: (incident: Incident) => void;
};

export function ResolveIncident({ incident, onResolved }: ResolveIncidentProps) {
  async function resolve(data: FormData) {
    const fix = getText(data, "fix");
    const resolvedAt = getTime(data, "resolved_at") ?? new Date().toISOString();

    if (!fix) throw new Error("fix is required");
    if (new Date(resolvedAt) < new Date(incident.started_at)) {
      throw new Error("it can't be resolved before it started");
    }

    onResolved(
      await updateIncident(incident.id, { fix, resolved_at: resolvedAt }),
    );
  }

  return (
    <FormModal
      title="Resolve incident"
      openLabel="Resolve"
      submitLabel="Resolve incident"
      onSubmit={resolve}
    >
      <label className="form-wide">
        <span>
          Fix <span aria-hidden="true">*</span>
        </span>
        <input name="fix" placeholder="What fixed it?" required />
      </label>
      <TimeField label="Resolved at" name="resolved_at" />
    </FormModal>
  );
}
