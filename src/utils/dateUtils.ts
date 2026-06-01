/**
 * Pure date utility functions for Car Rental Morocco.
 *
 * All comparisons are done at the date level (year/month/day) to avoid
 * timezone issues. Dates are expected as ISO date strings "YYYY-MM-DD".
 */

/**
 * Parses an ISO date string "YYYY-MM-DD" into { year, month, day } parts.
 */
function parseDateParts(date: string): { year: number; month: number; day: number } {
  const [year, month, day] = date.split('-').map(Number);
  return { year, month, day };
}

/**
 * Converts date parts to a comparable numeric value (YYYYMMDD).
 */
function toComparable(date: string): number {
  const { year, month, day } = parseDateParts(date);
  return year * 10000 + month * 100 + day;
}

/**
 * Returns true if endDate is strictly after startDate.
 * Dates are ISO date strings "YYYY-MM-DD".
 */
export function isEndAfterStart(startDate: string, endDate: string): boolean {
  return toComparable(endDate) > toComparable(startDate);
}

/**
 * Returns true if startDate is today or in the future.
 * Comparison is done at the date level (ignoring time/timezone).
 */
export function isStartDateInFuture(startDate: string): boolean {
  const now = new Date();
  const todayComparable =
    now.getFullYear() * 10000 + (now.getMonth() + 1) * 100 + now.getDate();
  return toComparable(startDate) >= todayComparable;
}

/**
 * Returns true if the date range is valid:
 * - startDate is today or in the future
 * - endDate is strictly after startDate
 */
export function isValidDateRange(startDate: string, endDate: string): boolean {
  return isStartDateInFuture(startDate) && isEndAfterStart(startDate, endDate);
}
