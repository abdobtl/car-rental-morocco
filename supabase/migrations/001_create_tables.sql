-- Migration 001: Create core tables
-- Run this in your Supabase SQL editor

-- ============================================================
-- profiles table
-- Extends auth.users with application-level user data.
-- A trigger (see 002_create_trigger.sql) auto-inserts a row
-- here whenever a new auth.users row is created.
-- ============================================================
CREATE TABLE IF NOT EXISTS public.profiles (
  id          UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  name        TEXT NOT NULL,
  role        TEXT NOT NULL DEFAULT 'user'
                CHECK (role IN ('user', 'admin')),
  status      TEXT NOT NULL DEFAULT 'active'
                CHECK (status IN ('active', 'disabled')),
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================
-- cars table
-- Stores the rental car inventory managed by admins.
-- ============================================================
CREATE TABLE IF NOT EXISTS public.cars (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name            TEXT NOT NULL,
  model           TEXT NOT NULL,
  category        TEXT NOT NULL,
  price_per_day   NUMERIC(10, 2) NOT NULL CHECK (price_per_day > 0),
  availability    TEXT NOT NULL DEFAULT 'available'
                    CHECK (availability IN ('available', 'unavailable')),
  description     TEXT,
  image_url       TEXT,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================
-- reservations table
-- Links a client (profiles) to a car for a date range.
-- ============================================================
CREATE TABLE IF NOT EXISTS public.reservations (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id       UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  car_id        UUID NOT NULL REFERENCES public.cars(id) ON DELETE CASCADE,
  start_date    DATE NOT NULL,
  end_date      DATE NOT NULL,
  total_price   NUMERIC(10, 2) NOT NULL CHECK (total_price > 0),
  status        TEXT NOT NULL DEFAULT 'pending'
                  CHECK (status IN ('pending', 'confirmed', 'cancelled')),
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT valid_date_range CHECK (end_date > start_date)
);

-- ============================================================
-- notifications table
-- Stores per-user notifications for reservation events.
-- ============================================================
CREATE TABLE IF NOT EXISTS public.notifications (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id     UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  type        TEXT NOT NULL
                CHECK (type IN ('reservation_created', 'reservation_cancelled')),
  message     TEXT NOT NULL,
  is_read     BOOLEAN NOT NULL DEFAULT FALSE,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
