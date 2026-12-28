import type { Event, Incident, IncidentSummary } from "./types";

const API_URL = "http://localhost:8080";

async function getJSON<T>(path: string): Promise<T> {
  const response = await fetch(`${API_URL}${path}`);
  if (!response.ok) {
    throw new Error(`Request failed: ${response.status}`);
  }

  return response.json();
}

export function listIncidents(): Promise<IncidentSummary[]> {
  return getJSON("/incidents");
}

export function getIncident(incidentID: string): Promise<Incident> {
  return getJSON(`/incidents/${incidentID}`);
}

export function listIncidentEvents(incidentID: string): Promise<Event[]> {
  return getJSON(`/incidents/${incidentID}/events`);
}
