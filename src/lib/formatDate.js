// Fixed locale + UTC time zone so server and client render the exact same
// string regardless of the machine's local time zone (avoids hydration
// mismatches for dates parsed from plain "YYYY-MM-DD" strings).
export function formatDate(iso, options = { month: "short", day: "numeric", year: "numeric" }) {
  return new Intl.DateTimeFormat("en-US", { ...options, timeZone: "UTC" }).format(new Date(iso));
}
