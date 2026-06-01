/**
 * Pure filtering and sorting utility functions for Car Rental Morocco.
 *
 * These functions implement the car filtering pipeline used by the HomePage.
 * Each step is a pure function, making the pipeline easy to test and compose.
 */

import type { Car, CarAvailability, CarFilters, SortOption } from '../types';

/**
 * Filters cars by case-insensitive substring match on name or model.
 */
export function searchCars(cars: Car[], query: string): Car[] {
  if (!query) return cars;
  const lower = query.toLowerCase();
  return cars.filter(
    (car) =>
      car.name.toLowerCase().includes(lower) ||
      car.model.toLowerCase().includes(lower)
  );
}

/**
 * Filters cars whose price_per_day is within [min, max] (inclusive).
 * If min is undefined, no lower bound. If max is undefined, no upper bound.
 */
export function filterByPrice(cars: Car[], min?: number, max?: number): Car[] {
  return cars.filter((car) => {
    if (min !== undefined && car.price_per_day < min) return false;
    if (max !== undefined && car.price_per_day > max) return false;
    return true;
  });
}

/**
 * Filters cars by exact category match.
 * If category is undefined or empty, returns all cars.
 */
export function filterByCategory(cars: Car[], category?: string): Car[] {
  if (!category) return cars;
  return cars.filter((car) => car.category === category);
}

/**
 * Filters cars by exact availability match.
 * If availability is undefined, returns all cars.
 */
export function filterByAvailability(
  cars: Car[],
  availability?: CarAvailability
): Car[] {
  if (availability === undefined) return cars;
  return cars.filter((car) => car.availability === availability);
}

/**
 * Sorts cars by price_per_day.
 * 'price_asc' = ascending, 'price_desc' = descending, 'default' = by created_at desc.
 */
export function sortCars(cars: Car[], sort: SortOption): Car[] {
  const sorted = [...cars];
  switch (sort) {
    case 'price_asc':
      return sorted.sort((a, b) => a.price_per_day - b.price_per_day);
    case 'price_desc':
      return sorted.sort((a, b) => b.price_per_day - a.price_per_day);
    case 'default':
    default:
      return sorted.sort(
        (a, b) =>
          new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
      );
  }
}

/**
 * Applies the full filter pipeline: search → price → category → availability → sort.
 * This is the main function used by the HomePage.
 */
export function applyFilters(cars: Car[], filters: CarFilters): Car[] {
  let result = cars;
  result = searchCars(result, filters.search ?? '');
  result = filterByPrice(result, filters.minPrice, filters.maxPrice);
  result = filterByCategory(result, filters.category);
  result = filterByAvailability(result, filters.availability);
  result = sortCars(result, filters.sort ?? 'default');
  return result;
}
