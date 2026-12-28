import { useEffect, useState } from "react";
import { Link } from "react-router";
import { listIncidents } from "../api";
import { Logo } from "../components/Logo";
import { formatDateTime } from "../format";
import type { Incident } from "../types";
import "./Incidents.css";

export function IncidentsPage() {
  const [incidents, setIncidents] = useState<Incident[] | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    listIncidents()
      .then(setIncidents)
      .catch(() => setError("Could not load incidents"));
  }, []);

  return (
    <>
      <header className="incidents-header">
        <Logo />
      </header>
      <main className="incidents">
        <Link to="/">← Home</Link>
        <h1>Incidents</h1>
        {error && <p>{error}</p>}
        {!error && !incidents && <p>Loading...</p>}
        {incidents?.length === 0 && <p>No incidents yet</p>}
        <ul>
          {incidents?.map((incident) => (
            <li key={incident.id}>
              <Link className="incident-link" to={`/incidents/${incident.id}`}>
                <span>{incident.title}</span>
                <time dateTime={incident.started_at}>
                  {formatDateTime(incident.started_at)}
                </time>
              </Link>
            </li>
          ))}
        </ul>
      </main>
    </>
  );
}
