import { integrations } from "../integrations";
import type { App } from "../types";
import { AppInput } from "./AppInput";
import "./AppTable.css";
import { Table } from "./Table";

export function AppTable({ apps }: { apps: App[] }) {
  return (
    <Table>
      <thead>
        <tr>
          <th>App name</th>
          {integrations.map(({ key, label }) => (
            <th key={key}>{label}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {apps.map((app) => (
          <tr key={app.id} className="app-row">
            <td>{app.name}</td>
            {integrations.map((integration) => (
              <td key={integration.key}>
                <AppInput app={app} integration={integration} />
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </Table>
  );
}
