-- Migration 002: Auto-create profile on user sign-up
-- Run this in your Supabase SQL editor AFTER 001_create_tables.sql

-- ============================================================
-- Function: handle_new_user
-- Automatically inserts a row into public.profiles whenever
-- a new row is inserted into auth.users (i.e., on sign-up).
-- The user's display name is taken from the raw_user_meta_data
-- JSON field (populated by authService.signUp), falling back
-- to the email address if no name was provided.
-- ============================================================
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger AS $$
BEGIN
  INSERT INTO public.profiles (id, name, role, status)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data->>'name', NEW.email),
    'user',
    'active'
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- ============================================================
-- Trigger: on_auth_user_created
-- Fires AFTER INSERT on auth.users, once per row.
-- ============================================================
CREATE OR REPLACE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE PROCEDURE public.handle_new_user();
