import type { Event } from "../types.ts";
import { TimelineEvent } from "./TimelineEvent.tsx";

export function Timeline({ events }: { events: Event[] }) {
  if (events.length === 0) {
    return <p>No events yet</p>;
  }
  return (
    <ol>
      {events.map((event) => (
        <TimelineEvent key={event.id} event={event} />
      ))}
    </ol>
  );
}
