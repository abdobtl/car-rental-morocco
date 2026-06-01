-- =============================================================================
-- Migration 005: Supabase Storage Policies for car-images bucket
-- =============================================================================
--
-- IMPORTANT: Before running this migration, you must create the storage bucket
-- manually via the Supabase dashboard or API. SQL cannot create storage buckets.
--
-- Steps to create the bucket:
--   1. Go to your Supabase project dashboard.
--   2. Click "Storage" in the left sidebar.
--   3. Click "New bucket".
--   4. Set the name to: car-images
--   5. Enable "Public bucket" (toggle ON) so car images are publicly readable.
--   6. Click "Create bucket".
--
-- After creating the bucket, run this SQL file to apply the access policies.
-- =============================================================================

-- -----------------------------------------------------------------------------
-- Policy 1: Public read access
-- Anyone (including unauthenticated guests) can view car images.
-- -----------------------------------------------------------------------------
CREATE POLICY "car_images_select_public"
  ON storage.objects
  FOR SELECT
  USING (bucket_id = 'car-images');

-- -----------------------------------------------------------------------------
-- Policy 2: Admin-only upload (INSERT)
-- Only authenticated users with role = 'admin' may upload new images.
-- -----------------------------------------------------------------------------
CREATE POLICY "car_images_insert_admin"
  ON storage.objects
  FOR INSERT
  WITH CHECK (
    bucket_id = 'car-images'
    AND auth.role() = 'authenticated'
    AND EXISTS (
      SELECT 1
      FROM public.profiles
      WHERE id = auth.uid()
        AND role = 'admin'
    )
  );

-- -----------------------------------------------------------------------------
-- Policy 3: Admin-only update
-- Only authenticated admins may replace / overwrite existing images.
-- -----------------------------------------------------------------------------
CREATE POLICY "car_images_update_admin"
  ON storage.objects
  FOR UPDATE
  USING (
    bucket_id = 'car-images'
    AND auth.role() = 'authenticated'
    AND EXISTS (
      SELECT 1
      FROM public.profiles
      WHERE id = auth.uid()
        AND role = 'admin'
    )
  );

-- -----------------------------------------------------------------------------
-- Policy 4: Admin-only delete
-- Only authenticated admins may delete images.
-- -----------------------------------------------------------------------------
CREATE POLICY "car_images_delete_admin"
  ON storage.objects
  FOR DELETE
  USING (
    bucket_id = 'car-images'
    AND auth.role() = 'authenticated'
    AND EXISTS (
      SELECT 1
      FROM public.profiles
      WHERE id = auth.uid()
        AND role = 'admin'
    )
  );
