export function getText(data: FormData, name: string): string {
  return String(data.get(name) ?? "").trim();
}

export function getTime(data: FormData, name: string): string | undefined {
  const value = getText(data, name);
  return value ? new Date(value).toISOString() : undefined;
}
