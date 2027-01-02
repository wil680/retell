import type {
  App,
  CreateAppInput,
  CreateIncidentInput,
  Event,
  Incident,
  IncidentSummary,
  UpdateAppInput,
  UpdateIncidentInput,
} from "./types";

const API_URL = "http://localhost:8080";

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const response = await fetch(`${API_URL}${path}`, options).catch(() => {
    throw new Error("can't reach the server");
  });
  if (!response.ok) {
    const body = await response.json().catch(() => null);
    throw new Error(body?.error ?? "something went wrong");
  }

  return response.json();
}

export function listApps(): Promise<App[]> {
  return request("/apps");
}

export function createApp(app: CreateAppInput): Promise<App> {
  return request("/apps", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(app),
  });
}

export function updateApp(
  appID: string,
  changes: UpdateAppInput,
): Promise<App> {
  return request(`/apps/${appID}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(changes),
  });
}

export function listIncidents(): Promise<IncidentSummary[]> {
  return request("/incidents");
}

export function getIncident(incidentID: string): Promise<Incident> {
  return request(`/incidents/${incidentID}`);
}

export function listIncidentEvents(incidentID: string): Promise<Event[]> {
  return request(`/incidents/${incidentID}/events`);
}

export function createIncident(incident: CreateIncidentInput): Promise<Incident> {
  return request("/incidents", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(incident),
  });
}

export function updateIncident(
  incidentID: string,
  changes: UpdateIncidentInput,
): Promise<Incident> {
  return request(`/incidents/${incidentID}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(changes),
  });
}
