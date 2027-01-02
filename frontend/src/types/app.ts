export type App = {
  id: string;
  name: string;
  sentry: string | null;
  github: string | null;
  gitlab: string | null;
};

export type CreateAppInput = {
  name: string;
  sentry: string;
  github: string;
  gitlab: string;
};

export type UpdateAppInput = Partial<Omit<CreateAppInput, "name">>;
