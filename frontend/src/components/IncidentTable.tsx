import type { IncidentSummary } from "../types";
import { IncidentRow } from "./IncidentRow";
import "./IncidentTable.css";
import { Table } from "./Table";

export function IncidentTable({ incidents }: { incidents: IncidentSummary[] }) {
  return (
    <Table clickable>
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
    </Table>
  );
}
