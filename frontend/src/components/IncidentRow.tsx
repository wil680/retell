import { Link } from "react-router";
import { formatDateTime, formatTimeAgo } from "../format";
import type { IncidentSummary } from "../types";

export function IncidentRow({ incident }: { incident: IncidentSummary }) {
  const isOpen = incident.resolved_at === null;

  return (
    <tr
      className="incident-row"
      title={`Started ${formatDateTime(incident.started_at)}`}
    >
      <td>
        <Link className="incident-link" to={`/incidents/${incident.id}`}>
          {incident.title}
        </Link>
      </td>
      <td className="incident-muted">{incident.app}</td>
      <td className="incident-muted col-events">{incident.event_count || "-"}</td>
      <td className={isOpen ? "incident-open" : "incident-muted"}>
        {isOpen ? "open" : "resolved"}
      </td>
      <td>
        <time dateTime={incident.started_at}>
          {formatTimeAgo(incident.started_at)}
        </time>
      </td>
    </tr>
  );
}
