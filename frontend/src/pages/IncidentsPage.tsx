import { useEffect, useState } from "react";
import { listIncidents } from "../api";
import { IncidentRow } from "../components/IncidentRow";
import { PageLayout } from "../components/PageLayout";
import type { IncidentSummary } from "../types";

export function IncidentsPage() {
  const [incidents, setIncidents] = useState<IncidentSummary[] | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    listIncidents()
      .then(setIncidents)
      .catch(() => setError("Could not load incidents"));
  }, []);

  return (
    <PageLayout>
      <h1>Incidents</h1>
      {error && <p>{error}</p>}
      {!error && !incidents && <p>Loading...</p>}
      {incidents?.length === 0 && <p>No incidents yet</p>}
      <ul>
        {incidents?.map((incident) => (
          <IncidentRow key={incident.id} incident={incident} />
        ))}
      </ul>
    </PageLayout>
  );
}
