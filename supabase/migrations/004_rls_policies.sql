-- =============================================================================
-- Migration 004: Row-Level Security (RLS) Policies
-- =============================================================================
-- This migration enables RLS on all four core tables and creates fine-grained
-- access policies that enforce data isolation at the database layer.
--
-- Admin check pattern used throughout:
--   EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'admin')
--
-- This pattern reads the role from the profiles table on every policy evaluation,
-- ensuring that role changes take effect immediately without requiring a new JWT.
-- =============================================================================


-- =============================================================================
-- Enable RLS on all tables
-- =============================================================================

ALTER TABLE public.profiles      ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.cars          ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.reservations  ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.notifications ENABLE ROW LEVEL SECURITY;


-- =============================================================================
-- profiles policies
-- =============================================================================

-- Users can read their own profile.
-- Allows a logged-in user to fetch their own row (e.g. to display their name/role).
CREATE POLICY "profiles_select_own" ON public.profiles
  FOR SELECT
  USING (auth.uid() = id);

-- Admins can read all profiles.
-- Required for the Admin Users Management page to list all users.
CREATE POLICY "profiles_select_admin" ON public.profiles
  FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.profiles
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

-- Admins can update any profile (e.g. change role or status).
-- Non-admins cannot update profiles — not even their own — to prevent
-- self-promotion to admin.
CREATE POLICY "profiles_update_admin" ON public.profiles
  FOR UPDATE
  USING (
    EXISTS (
      SELECT 1 FROM public.profiles
      WHERE id = auth.uid() AND role = 'admin'
    )
  );


-- =============================================================================
-- cars policies
-- =============================================================================

-- Anyone (including unauthenticated guests using the anon key) can read cars.
-- This allows the public car browsing page to work without authentication.
CREATE POLICY "cars_select_public" ON public.cars
  FOR SELECT
  USING (true);

-- Only admins can insert new cars.
CREATE POLICY "cars_insert_admin" ON public.cars
  FOR INSERT
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.profiles
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

-- Only admins can update existing cars (e.g. change price, availability).
CREATE POLICY "cars_update_admin" ON public.cars
  FOR UPDATE
  USING (
    EXISTS (
      SELECT 1 FROM public.profiles
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

-- Only admins can delete cars.
CREATE POLICY "cars_delete_admin" ON public.cars
  FOR DELETE
  USING (
    EXISTS (
      SELECT 1 FROM public.profiles
      WHERE id = auth.uid() AND role = 'admin'
    )
  );


-- =============================================================================
-- reservations policies
-- =============================================================================

-- Clients can read their own reservations.
-- Ensures a user can only see their own booking history.
CREATE POLICY "reservations_select_own" ON public.reservations
  FOR SELECT
  USING (auth.uid() = user_id);

-- Admins can read all reservations.
-- Required for the Admin Reservations Management page.
CREATE POLICY "reservations_select_admin" ON public.reservations
  FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.profiles
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

-- Clients can insert reservations only for themselves.
-- Prevents a user from creating a reservation on behalf of another user.
CREATE POLICY "reservations_insert_own" ON public.reservations
  FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- Clients can update (cancel) their own reservations, but only while pending.
-- Once a reservation is confirmed or already cancelled, the client cannot
-- modify it — only an admin can.
CREATE POLICY "reservations_update_own" ON public.reservations
  FOR UPDATE
  USING (auth.uid() = user_id AND status = 'pending');

-- Admins can update any reservation (e.g. confirm, cancel, or change status).
CREATE POLICY "reservations_update_admin" ON public.reservations
  FOR UPDATE
  USING (
    EXISTS (
      SELECT 1 FROM public.profiles
      WHERE id = auth.uid() AND role = 'admin'
    )
  );


-- =============================================================================
-- notifications policies
-- =============================================================================

-- Users can read their own notifications.
-- Ensures notification data is private to each user.
CREATE POLICY "notifications_select_own" ON public.notifications
  FOR SELECT
  USING (auth.uid() = user_id);

-- Users can update (mark as read) their own notifications.
-- Allows the client to set is_read = true on their own notifications.
CREATE POLICY "notifications_update_own" ON public.notifications
  FOR UPDATE
  USING (auth.uid() = user_id);

-- The service role (used by Postgres triggers and Edge Functions) can insert
-- notifications on behalf of any user. The service role bypasses RLS entirely,
-- so no explicit policy is needed — this comment documents the intent.
--
-- Notifications are created server-side (via a Postgres trigger or Edge Function)
-- when a reservation is created or cancelled. The client never inserts
-- notifications directly.
