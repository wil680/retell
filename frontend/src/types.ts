export type Event = {
  id: string;
  incident_id: string;
  source: string;
  title: string;
  occurred_at: string;
};

export type Incident = {
  id: string;
  title: string;
  app: string;
  started_at: string;
  resolved_at: string | null;
  fix: string | null;
};

export type IncidentSummary = Incident & {
  event_count: number;
  last_event_title: string;
};

export type CreateIncidentInput = {
  title: string;
  app: string;
  started_at?: string;
};

export type UpdateIncidentInput = {
  title?: string;
  app?: string;
  resolved_at?: string;
  fix?: string;
};
