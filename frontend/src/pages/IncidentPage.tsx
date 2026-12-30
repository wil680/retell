import { useEffect, useState } from "react";
import { Link } from "react-router";
import { getIncident, listIncidentEvents } from "../api";
import { PageLayout } from "../components/PageLayout";
import { ResolveIncident } from "../components/ResolveIncident";
import { Spinner } from "../components/Spinner";
import { Timeline } from "../components/Timeline";
import { formatDateTime } from "../format";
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
      {incident && (
        <>
          <div className="incidents-title">
            <h1>{incident.title}</h1>
            {!incident.resolved_at && (
              <ResolveIncident incident={incident} onResolved={setIncident} />
            )}
          </div>
          {incident.resolved_at && (
            <div className="incident-resolution">
              <p>Resolved {formatDateTime(incident.resolved_at)}</p>
              {incident.fix && <p>Fix: {incident.fix}</p>}
            </div>
          )}
        </>
      )}
      {events && <Timeline events={events} />}
    </PageLayout>
  );
}
