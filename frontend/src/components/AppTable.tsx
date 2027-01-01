import { integrations } from "../integrations";
import type { App } from "../types";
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
            {integrations.map(({ key, label, placeholder }) => (
              <td key={key}>
                <input
                  className="app-input"
                  name={key}
                  defaultValue={app[key] ?? ""}
                  placeholder={placeholder}
                  aria-label={`${label} for ${app.name}`}
                  autoComplete="off"
                  spellCheck={false}
                />
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </Table>
  );
}
