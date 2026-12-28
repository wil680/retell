import { useEffect, useState } from "react";
import { listIncidents } from "../api";
import { IncidentRow } from "../components/IncidentRow";
import { NewIncident } from "../components/NewIncident";
import { PageLayout } from "../components/PageLayout";
import { Spinner } from "../components/Spinner";
import type { IncidentSummary } from "../types";

export function IncidentsPage() {
  const [incidents, setIncidents] = useState<IncidentSummary[] | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    listIncidents()
      .then(setIncidents)
      .catch(() => setError("Could not load incidents"));
  }, []);

  const apps = [...new Set(incidents?.map((incident) => incident.app))].sort();

  return (
    <PageLayout>
      <div className="incidents-title">
        <h1>Incidents</h1>
        <NewIncident apps={apps} />
      </div>
      {error && <p>{error}</p>}
      {!error && !incidents && <Spinner />}
      {incidents?.length === 0 && <p>No incidents yet</p>}
      <ul>
        {incidents?.map((incident) => (
          <IncidentRow key={incident.id} incident={incident} />
        ))}
      </ul>
    </PageLayout>
  );
}
