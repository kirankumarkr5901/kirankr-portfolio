// The internship (Feb 2023 – Jan 2024) is intentionally excluded — experience is counted
// from the full-time start date only.
const FULL_TIME_START_DATE = new Date(2024, 0, 1);

/**
 * Formats the time elapsed since `from` (defaults to the full-time start date) as
 * "X years Y months", computed against the current date so it never goes stale.
 */
export function getExperienceDuration(from: Date = FULL_TIME_START_DATE, to = new Date()): string {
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
