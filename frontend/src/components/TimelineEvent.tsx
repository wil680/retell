import type { Event } from "../types.ts";

export function TimelineEvent({ event }: { event: Event }) {
  return (
    <li>
      <strong>(event.source)</strong> {event.title}
    </li>
  );
}
