import { supabase } from '../lib/supabaseClient'
import type { Car, CarInput } from '../types'
import { uploadCarImage, deleteCarImage } from './storageService'

/**
 * Fetch all cars ordered by created_at descending.
 */
export async function getCars(): Promise<Car[]> {
  const { data, error } = await supabase
    .from('cars')
    .select('*')
    .order('created_at', { ascending: false })
  if (error) throw new Error(error.message)
  return data as Car[]
}

/**
 * Fetch a single car by its ID.
 * Throws if the car is not found.
 */
export async function getCarById(id: string): Promise<Car> {
  const { data, error } = await supabase
    .from('cars')
    .select('*')
    .eq('id', id)
    .single()
  if (error) throw new Error(error.message)
  if (!data) throw new Error(`Car with id "${id}" not found`)
  return data as Car
}

/**
 * Create a new car record.
 * If an imageFile is provided, it is uploaded first and the resulting URL
 * is stored in image_url.
 */
export async function createCar(data: CarInput, imageFile?: File): Promise<Car> {
  let carData = { ...data }

  if (imageFile) {
    // We need a temporary placeholder id for the storage path; we'll use a
    // UUID-like value derived from the filename + timestamp.
    const tempId = crypto.randomUUID()
    const imageUrl = await uploadCarImage(tempId, imageFile)
    carData = { ...carData, image_url: imageUrl }
  }

  const { data: created, error } = await supabase
    .from('cars')
    .insert(carData)
    .select()
    .single()
  if (error) throw new Error(error.message)
  return created as Car
}

/**
 * Update an existing car record.
 * If an imageFile is provided, it is uploaded and image_url is updated.
 */
export async function updateCar(
  id: string,
  data: Partial<CarInput>,
  imageFile?: File
): Promise<Car> {
  let carData = { ...data }

  if (imageFile) {
    const imageUrl = await uploadCarImage(id, imageFile)
    carData = { ...carData, image_url: imageUrl }
  }

  const { data: updated, error } = await supabase
    .from('cars')
    .update(carData)
    .eq('id', id)
    .select()
    .single()
  if (error) throw new Error(error.message)
  return updated as Car
}

/**
 * Delete a car record.
 * If the car has an associated image, it is removed from storage first.
 */
export async function deleteCar(id: string): Promise<void> {
  // Fetch the car to get the image_url before deleting
  const car = await getCarById(id)

  if (car.image_url) {
    // Extract the storage path from the public URL
    // Public URL format: .../storage/v1/object/public/car-images/{path}
    const url = new URL(car.image_url)
    const pathSegments = url.pathname.split('/car-images/')
    if (pathSegments.length > 1) {
      const storagePath = pathSegments[1]
      await deleteCarImage(storagePath)
    }
  }

  const { error } = await supabase.from('cars').delete().eq('id', id)
  if (error) throw new Error(error.message)
}
