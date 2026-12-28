import { formatDateTime } from "../format.ts";
import type { Event } from "../types.ts";
import { LinkedText } from "./LinkedText.tsx";

export function TimelineEvent({ event }: { event: Event }) {
  return (
    <li className="timeline-event">
      <time dateTime={event.occurred_at}>
        {formatDateTime(event.occurred_at)}
      </time>
      <strong>
        <LinkedText text={event.source} />
      </strong>
      <span>
        <LinkedText text={event.title} />
      </span>
    </li>
  );
}
