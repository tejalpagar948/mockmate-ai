export function formatRelativeDate(date: Date): string {
  const value = new Date(date).getTime();
  if (Number.isNaN(value)) return "Unknown";

  const diffMs = Date.now() - value;
  const minutes = Math.floor(diffMs / 60000);
  if (minutes < 1) return "Just now";
  if (minutes < 60) return `${minutes}m ago`;

  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;

  const days = Math.floor(hours / 24);
  if (days < 7) return `${days}d ago`;

  const weeks = Math.floor(days / 7);
  if (weeks < 5) return `${weeks}w ago`;

  return formatDate(date);
}

export function formatDate(date: Date): string {
  const value = new Date(date);
  if (Number.isNaN(value.getTime())) return "Unknown";
  const sameYear = value.getFullYear() === new Date().getFullYear();
  return value.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    ...(sameYear ? {} : { year: "numeric" }),
  });
}
