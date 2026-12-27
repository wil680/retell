import type { Event } from "./types";

const API_URL = "http://localhost:8080";

export async function listIncidentEvents(incidentID: string): Promise<Event[]> {
  const response = await fetch(`${API_URL}/incidents/${incidentID}/events`);
  if (!response.ok) {
    throw new Error(`Request failed: ${response.status}`);
  }

  return response.json();
}
