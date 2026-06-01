-- Seed data for development and testing
-- Run this in your Supabase SQL editor AFTER all migrations

-- ============================================================
-- Sample cars (5 cars across different categories and prices)
-- ============================================================
INSERT INTO public.cars (name, model, category, price_per_day, availability, description, image_url)
VALUES
  (
    'Dacia Logan',
    'Logan 1.0 SCe',
    'Economy',
    250.00,
    'available',
    'Compact and fuel-efficient sedan, perfect for city driving and short trips around Morocco. Air conditioning, Bluetooth, and USB charging included.',
    NULL
  ),
  (
    'Renault Clio',
    'Clio V 1.0 TCe',
    'Economy',
    320.00,
    'available',
    'Modern hatchback with excellent fuel economy. Ideal for navigating the medinas and coastal roads. Includes GPS navigation and parking sensors.',
    NULL
  ),
  (
    'Volkswagen Tiguan',
    'Tiguan 2.0 TDI',
    'SUV',
    750.00,
    'available',
    'Spacious and comfortable SUV suitable for families and long-distance travel across Morocco. 4WD capability for Atlas Mountain excursions. Includes panoramic roof and premium sound system.',
    NULL
  ),
  (
    'Mercedes-Benz C-Class',
    'C 200 AMG Line',
    'Luxury',
    1200.00,
    'available',
    'Premium executive sedan for business travel or a luxurious Moroccan road trip. Features leather seats, advanced driver assistance, and a Burmester sound system.',
    NULL
  ),
  (
    'Toyota Hilux',
    'Hilux 2.8 D-4D',
    'SUV',
    900.00,
    'unavailable',
    'Rugged 4x4 pickup truck built for off-road adventures in the Sahara and High Atlas. Double cab with seating for 5. Currently undergoing scheduled maintenance.',
    NULL
  );
