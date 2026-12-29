import { useNavigate } from "react-router";
import { createIncident } from "../api";
import { getText, getTime } from "../form";
import { FormModal } from "./FormModal";
import { TimeField } from "./TimeField";

export function NewIncident({ apps }: { apps: string[] }) {
  const navigate = useNavigate();

  async function create(data: FormData) {
    const incident = await createIncident({
      title: getText(data, "title"),
      app: getText(data, "app"),
      started_at: getTime(data, "started_at"),
    });
    navigate(`/incidents/${incident.id}`);
  }

  return (
    <FormModal
      title="New incident"
      openLabel="New incident"
      submitLabel="Create incident"
      onSubmit={create}
    >
      <label>
        <span>
          App <span aria-hidden="true">*</span>
        </span>
        <input name="app" list="apps" placeholder="checkout-api" required />
      </label>
      <datalist id="apps">
        {apps.map((app) => (
          <option key={app} value={app} />
        ))}
      </datalist>
      <TimeField label="Started at" name="started_at" />
      <label className="form-wide">
        <span>
          Title <span aria-hidden="true">*</span>
        </span>
        <input name="title" placeholder="What's going wrong?" required />
      </label>
    </FormModal>
  );
}
