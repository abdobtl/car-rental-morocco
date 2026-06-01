-- Migration 003: Auto-update updated_at on cars table
-- Run this in your Supabase SQL editor AFTER 001_create_tables.sql

-- ============================================================
-- Function: update_updated_at_column
-- Sets the updated_at column to the current timestamp before
-- any UPDATE on a table that has this trigger attached.
-- ============================================================
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- ============================================================
-- Trigger: update_cars_updated_at
-- Fires BEFORE UPDATE on the cars table, once per row.
-- ============================================================
CREATE TRIGGER update_cars_updated_at
  BEFORE UPDATE ON public.cars
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
