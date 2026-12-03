const fullDate = new Intl.DateTimeFormat("en-US", { month: "short", day: "2-digit", year: "numeric", timeZone: "UTC" });

/** "2026-11-18" -> "Nov 18, 2026" */
export function formatDate(value: string) {
  const [year, month, day] = value.split("-").map(Number);
  return fullDate.format(new Date(Date.UTC(year, month - 1, day)));
}

/** Two-letter tile label for a technology, as in the Stack design. */
export function monogram(name: string) {
  return name.replace(/[^A-Za-z]/g, "").slice(0, 2) || name.slice(0, 2);
}

export function absoluteUrl(base: string, pathname = "/") {
  return new URL(pathname, base).toString();
}
