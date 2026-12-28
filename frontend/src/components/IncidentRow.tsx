import { Link } from "react-router";
import { formatShortDateTime, formatTimeAgo } from "../format";
import type { IncidentSummary } from "../types";
import "./IncidentRow.css";

export function IncidentRow({ incident }: { incident: IncidentSummary }) {
  const isOpen = incident.resolved_at === null;
  const events =
    incident.event_count === 1 ? "1 event" : `${incident.event_count} events`;

  let detail = "";
  if (isOpen && incident.last_event_title) {
    detail = `last: “${incident.last_event_title}”`;
  } else if (!isOpen && incident.fix) {
    detail = `fix: ${incident.fix}`;
  }

  return (
    <li>
      <Link className="incident-row" to={`/incidents/${incident.id}`}>
        <time dateTime={incident.started_at}>
          {formatShortDateTime(incident.started_at)}
        </time>
        <span className={isOpen ? "incident-open" : "incident-muted"}>
          {isOpen ? "open" : "resolved"}
        </span>
        <span className="incident-main">
          <strong>{incident.title}</strong>
          {detail && <span className="incident-muted">{detail}</span>}
        </span>
        <span className="incident-side">
          <span>{incident.app}</span>
          <span className="incident-muted">
            {formatTimeAgo(incident.started_at)} · {events}
          </span>
        </span>
      </Link>
    </li>
  );
}
