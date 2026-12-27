import { formatDateTime } from "../format.ts";
import type { Event } from "../types.ts";

export function TimelineEvent({ event }: { event: Event }) {
  return (
    <li className="timeline-event">
      <time dateTime={event.occurred_at}>
        {formatDateTime(event.occurred_at)}
      </time>
      <strong>{event.source}</strong>
      <span>{event.title}</span>
    </li>
  );
}
