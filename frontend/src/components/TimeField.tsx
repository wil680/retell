export function TimeField({ label, name }: { label: string; name: string }) {
  return (
    <label>
      {label}
      <input name={name} type="datetime-local" />
      <small>Leave empty to use the current time</small>
    </label>
  );
}
