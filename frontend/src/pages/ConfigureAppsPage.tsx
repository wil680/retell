import { useEffect, useState } from "react";
import { listApps } from "../api";
import { AppTable } from "../components/AppTable";
import { NewApp } from "../components/NewApp";
import { Spinner } from "../components/Spinner";
import type { App } from "../types";

export function ConfigureAppsPage() {
  const [apps, setApps] = useState<App[] | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    listApps()
      .then(setApps)
      .catch(() => setError("Could not load apps"));
  }, []);

  function addApp(app: App) {
    setApps((apps) =>
      [...(apps ?? []), app].sort((a, b) => a.name.localeCompare(b.name)),
    );
  }

  return (
    <>
      <div className="incidents-title">
        <h1>Configure Apps</h1>
        {apps && <NewApp onCreated={addApp} />}
      </div>
      {error && <p>{error}</p>}
      {!error && !apps && <Spinner />}
      {apps?.length === 0 && <p>No apps yet</p>}
      {apps && apps.length > 0 && <AppTable apps={apps} />}
    </>
  );
}
