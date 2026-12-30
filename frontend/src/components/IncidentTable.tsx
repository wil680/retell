import type { IncidentSummary } from "../types";
import { IncidentRow } from "./IncidentRow";
import "./IncidentTable.css";

export function IncidentTable({ incidents }: { incidents: IncidentSummary[] }) {
  return (
    <div className="incident-table">
      <table>
        <thead>
          <tr>
            <th>Incident</th>
            <th className="col-app">App</th>
            <th className="col-events">Events</th>
            <th className="col-status">Status</th>
            <th className="col-started">Started</th>
          </tr>
        </thead>
        <tbody>
          {incidents.map((incident) => (
            <IncidentRow key={incident.id} incident={incident} />
          ))}
        </tbody>
      </table>
    </div>
  );
}
