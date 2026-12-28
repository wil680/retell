import { useEffect, useState } from "react";
import { Link } from "react-router";
import { getIncident, listIncidentEvents } from "../api";
import { Logo } from "../components/Logo";
import { Timeline } from "../components/Timeline";
import type { Event, Incident } from "../types";
import "./Incidents.css";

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
    <>
      <header className="incidents-header">
        <Logo />
      </header>
      <main className="incidents">
        <Link to="/incidents">← All incidents</Link>
        {error && <p>{error}</p>}
        {!error && !events && <p>Loading...</p>}
        {incident && <h1>{incident.title}</h1>}
        {events && <Timeline events={events} />}
      </main>
    </>
  );
}
