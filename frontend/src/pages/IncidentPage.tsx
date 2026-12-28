import { useEffect, useState } from "react";
import { Link } from "react-router";
import { getIncident, listIncidentEvents } from "../api";
import { PageLayout } from "../components/PageLayout";
import { Spinner } from "../components/Spinner";
import { Timeline } from "../components/Timeline";
import type { Event, Incident } from "../types";

export function IncidentPage({ incidentId }: { incidentId: string }) {
  const [incident, setIncident] = useState<Incident | null>(null);
  const [events, setEvents] = useState<Event[] | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    Promise.all([getIncident(incidentId), listIncidentEvents(incidentId)])
      .then(([incident, events]) => {
        setIncident(incident);
        setEvents(events);
      })
      .catch(() => setError("Could not load the incident"));
  }, [incidentId]);

  return (
    <PageLayout>
      <Link to="/incidents">← All incidents</Link>
      {error && <p>{error}</p>}
      {!error && !events && <Spinner />}
      {incident && <h1>{incident.title}</h1>}
      {events && <Timeline events={events} />}
    </PageLayout>
  );
}
