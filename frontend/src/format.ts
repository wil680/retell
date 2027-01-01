export function formatDateTime(value: string): string {
  const date = new Date(value);
  const isThisYear = date.getFullYear() === new Date().getFullYear();
  const day = date.toLocaleDateString("en-US", {
    month: "short",
    day: "2-digit",
    year: isThisYear ? undefined : "numeric",
  });
  const time = date.toLocaleTimeString("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
  });

  return `${day} ${time}`;
}

export function formatTimeAgo(value: string): string {
  const minutes = Math.floor((Date.now() - new Date(value).getTime()) / 60_000);

  if (minutes < 120) return `${Math.max(minutes, 0)} min ago`;
  if (minutes < 48 * 60) return `${Math.floor(minutes / 60)} hours ago`;

  const days = Math.floor(minutes / (24 * 60));
  const months = Math.floor(days / (365.25 / 12));
  const years = Math.floor(days / 365.25);

  if (months < 1) return `${days} days ago`;
  if (years < 1) return months === 1 ? "1 month ago" : `${months} months ago`;
  return years === 1 ? "1 year ago" : `${years} years ago`;
}
