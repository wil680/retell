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
  started_at: string;
};
