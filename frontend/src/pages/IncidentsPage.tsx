import { useEffect, useState } from "react";
import { listIncidentEvents } from "../api";
import { Timeline } from ".././components/Timeline";
import type { Event } from "../types";

export function IncidentPage({ incidentId }: { incidentId: string }) {
  const [events, setEvents] = useState<Event[] | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    listIncidentEvents(incidentId)
      .then(setEvents)
      .catch(() => setError("Could not load the timeline"));
  }, [incidentId]);

  if (error) return <p>{error}</p>;
  if (!events) return <p>Loading...</p>;
  return <Timeline events={events} />;
}
