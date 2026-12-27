export function offsetMinutes(
  timeZone?: string,
  now: Date = new Date(),
): number {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat("en", {
      timeZone,
      hourCycle: "h23",
      year: "numeric",
      month: "numeric",
      day: "numeric",
      hour: "numeric",
      minute: "numeric",
    })
      .formatToParts(now)
      .map((part) => [part.type, Number(part.value)]),
  );
  const asUtc = Date.UTC(
    parts.year,
    parts.month - 1,
    parts.day,
    parts.hour,
    parts.minute,
  );
  return Math.round(
    (asUtc - Math.floor(now.getTime() / 60_000) * 60_000) / 60_000,
  );
}

export function describeDifference(minutes: number): string {
  if (minutes === 0) return "";
  const hours = Math.abs(minutes) / 60;
  const unit = hours === 1 ? "hour" : "hours";
  const direction = minutes > 0 ? "ahead of" : "behind";
  return `I'm ${hours} ${unit} ${direction} you.`;
}
