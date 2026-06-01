import { supabase } from '../lib/supabaseClient'

const BUCKET = 'car-images'

/**
 * Upload a car image to the car-images bucket.
 * Returns the public URL of the uploaded image.
 */
export async function uploadCarImage(carId: string, file: File): Promise<string> {
  const path = `${carId}/${file.name}`
  const { error } = await supabase.storage.from(BUCKET).upload(path, file, {
    upsert: true,
  })
  if (error) throw new Error(error.message)
  return getCarImageUrl(path)
}

/**
 * Delete a car image from the car-images bucket by its storage path.
 */
export async function deleteCarImage(path: string): Promise<void> {
  const { error } = await supabase.storage.from(BUCKET).remove([path])
  if (error) throw new Error(error.message)
}

/**
 * Get the public URL for a given storage path in the car-images bucket.
 */
export function getCarImageUrl(path: string): string {
  const { data } = supabase.storage.from(BUCKET).getPublicUrl(path)
  return data.publicUrl
}
