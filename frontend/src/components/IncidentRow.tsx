import { Link } from "react-router";
import { formatDateTime, formatTimeAgo } from "../format";
import type { IncidentSummary } from "../types";

export function IncidentRow({ incident }: { incident: IncidentSummary }) {
  const isOpen = incident.resolved_at === null;
  const events =
    incident.event_count === 1 ? "1 event" : `${incident.event_count} events`;

  return (
    <tr title={`Started ${formatDateTime(incident.started_at)}`}>
      <td>
        <Link className="incident-link" to={`/incidents/${incident.id}`}>
          {incident.title}
        </Link>
        <small>
          {incident.app} · {events}
        </small>
      </td>
      <td className={isOpen ? "incident-open" : "incident-resolved"}>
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
