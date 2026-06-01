/**
 * Central TypeScript type definitions for Car Rental Morocco.
 *
 * All entity interfaces mirror the Supabase database schema exactly so that
 * data returned by the service layer can be used without transformation.
 */

// =============================================================================
// Type aliases
// =============================================================================

/** Role assigned to a user account. Admins have full management access. */
export type UserRole = 'user' | 'admin';

/** Whether a user account is active or has been disabled by an admin. */
export type UserStatus = 'active' | 'disabled';

/** Whether a car is currently available for booking. */
export type CarAvailability = 'available' | 'unavailable';

/** Lifecycle status of a reservation. */
export type ReservationStatus = 'pending' | 'confirmed' | 'cancelled';

/** Payment status of a reservation. */
export type PaymentStatus = 'unpaid' | 'proof_submitted' | 'paid' | 'rejected';

/** Event type that triggered a notification. */
export type NotificationType = 'reservation_created' | 'reservation_cancelled';

/**
 * Sort option for the car listing.
 * - `price_asc`  — cheapest first
 * - `price_desc` — most expensive first
 * - `default`    — most recently added first (created_at DESC)
 */
export type SortOption = 'price_asc' | 'price_desc' | 'default';

// =============================================================================
// Entity interfaces
// =============================================================================

/**
 * User profile stored in the `profiles` table.
 * Linked 1-to-1 with a Supabase Auth user via the `id` foreign key.
 */
export interface Profile {
  /** UUID — matches the corresponding `auth.users.id`. */
  id: string;
  name: string;
  role: UserRole;
  status: UserStatus;
  phone?: string | null;
  /** ISO 8601 timestamp string. */
  created_at: string;
}

/** A rental car record from the `cars` table. */
export interface Car {
  /** UUID primary key. */
  id: string;
  name: string;
  model: string;
  /** Free-text category (e.g. "SUV", "Sedan", "Economy"). */
  category: string;
  /** Daily rental price in the local currency. Must be > 0. */
  price_per_day: number;
  availability: CarAvailability;
  /** Optional long-form description of the car. */
  description: string | null;
  /** Public URL of the car image stored in the `car-images` bucket. */
  image_url: string | null;
  /** ISO 8601 timestamp string. */
  created_at: string;
  /** ISO 8601 timestamp string — updated by a database trigger on every UPDATE. */
  updated_at: string;
}

/**
 * A reservation record from the `reservations` table.
 *
 * Dates are stored as ISO date strings (`YYYY-MM-DD`) without time components
 * to avoid timezone ambiguity.
 */
export interface Reservation {
  /** UUID primary key. */
  id: string;
  /** UUID of the client who made the reservation. */
  user_id: string;
  /** UUID of the reserved car. */
  car_id: string;
  /** Inclusive start date — format: `YYYY-MM-DD`. */
  start_date: string;
  /** Inclusive end date — format: `YYYY-MM-DD`. Must be after `start_date`. */
  end_date: string;
  /** Pre-calculated total price at the time of booking. Must be > 0. */
  total_price: number;
  status: ReservationStatus;
  /** Payment status */
  payment_status?: PaymentStatus;
  /** URL of the payment proof uploaded by the client */
  payment_proof_url?: string | null;
  /** ISO 8601 timestamp string. */
  created_at: string;

  // ---- Joined fields (optional — populated by queries that use `.select()` with joins) ----

  /** Basic car info joined from the `cars` table. */
  car?: Pick<Car, 'name' | 'model' | 'image_url'>;
  /** Basic profile info joined from the `profiles` table. */
  profile?: Pick<Profile, 'name'>;
}

/** A notification record from the `notifications` table. */
export interface Notification {
  /** UUID primary key. */
  id: string;
  /** UUID of the user this notification belongs to. */
  user_id: string;
  type: NotificationType;
  /** Human-readable notification message (already localised at creation time). */
  message: string;
  /** `false` until the user opens/acknowledges the notification. */
  is_read: boolean;
  /** ISO 8601 timestamp string. */
  created_at: string;
}

// =============================================================================
// Input types (used for create / update operations)
// =============================================================================

/** Payload for creating or updating a car record. */
export interface CarInput {
  name: string;
  model: string;
  category: string;
  /** Must be a positive number. */
  price_per_day: number;
  availability: CarAvailability;
  description?: string;
  /** Public URL of the uploaded image. Populated after the storage upload. */
  image_url?: string;
}

/**
 * Payload for creating a new reservation.
 * `total_price` is calculated client-side via `pricingUtils.calculateTotalPrice`
 * and re-validated server-side before persistence.
 */
export interface ReservationInput {
  car_id: string;
  /** ISO date string `YYYY-MM-DD`. Must be today or in the future. */
  start_date: string;
  /** ISO date string `YYYY-MM-DD`. Must be strictly after `start_date`. */
  end_date: string;
  total_price: number;
}

// =============================================================================
// Filter types
// =============================================================================

/** Filter and sort parameters for the car listing page. */
export interface CarFilters {
  /** Case-insensitive substring match against car `name` or `model`. */
  search?: string;
  /** Minimum `price_per_day` (inclusive). */
  minPrice?: number;
  /** Maximum `price_per_day` (inclusive). */
  maxPrice?: number;
  /** Exact category match (e.g. "SUV"). */
  category?: string;
  availability?: CarAvailability;
  sort?: SortOption;
}

// =============================================================================
// Auth types
// =============================================================================

/**
 * Minimal representation of the currently authenticated user.
 * Derived from the Supabase Auth session; does not include role or status
 * (those come from the `Profile` interface via the `profiles` table).
 */
export interface AuthUser {
  /** UUID — matches `profiles.id`. */
  id: string;
  email: string;
}
