/**
 * Pure pricing utility functions for Car Rental Morocco.
 *
 * Dates are expected as ISO date strings "YYYY-MM-DD".
 */

/**
 * Calculates the number of rental days (inclusive of both start and end date).
 * Example: 2025-01-01 to 2025-01-03 = 3 days
 */
export function calculateDays(startDate: string, endDate: string): number {
  const start = new Date(startDate);
  const end = new Date(endDate);
  const msPerDay = 1000 * 60 * 60 * 24;
  return Math.round((end.getTime() - start.getTime()) / msPerDay) + 1;
}

/**
 * Calculates the total rental price.
 * total = pricePerDay * calculateDays(startDate, endDate)
 */
export function calculateTotalPrice(
  pricePerDay: number,
  startDate: string,
  endDate: string
): number {
  return pricePerDay * calculateDays(startDate, endDate);
}
