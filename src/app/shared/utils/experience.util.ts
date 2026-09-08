// Counted from the internship start (Feb 2023) — that's continuous professional
// experience at Amadeus, and it's the span the resume claims.
const CAREER_START_DATE = new Date(2023, 1, 1);

/**
 * Formats the time elapsed since `from` (defaults to the career start date) as
 * "X years Y months", computed against the current date so it never goes stale.
 */
export function getExperienceDuration(from: Date = CAREER_START_DATE, to = new Date()): string {
  let months = (to.getFullYear() - from.getFullYear()) * 12 + (to.getMonth() - from.getMonth());
  if (to.getDate() < from.getDate()) {
    months -= 1;
  }
  months = Math.max(months, 0);

  const years = Math.floor(months / 12);
  const remainingMonths = months % 12;

  const parts: string[] = [];
  if (years > 0) {
    parts.push(`${years} ${years === 1 ? 'year' : 'years'}`);
  }
  if (remainingMonths > 0 || years === 0) {
    parts.push(`${remainingMonths} ${remainingMonths === 1 ? 'month' : 'months'}`);
  }
  return parts.join(' ');
}
