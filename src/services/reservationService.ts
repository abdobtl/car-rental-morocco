import { supabase } from '../lib/supabaseClient'
import type { Reservation, ReservationInput, ReservationStatus } from '../types'

/**
 * Fetch all reservations for the currently authenticated user,
 * with joined car data (name, model, image_url), ordered by created_at desc.
 */
export async function getMyReservations(): Promise<Reservation[]> {
  const { data, error } = await supabase
    .from('reservations')
    .select('*, car:cars(name, model, image_url)')
    .order('created_at', { ascending: false })
  if (error) throw new Error(error.message)
  return data as Reservation[]
}

/**
 * Admin only — fetch all reservations with joined car and profile data,
 * ordered by created_at desc.
 */
export async function getAllReservations(): Promise<Reservation[]> {
  const { data, error } = await supabase
    .from('reservations')
    .select('*, car:cars(name, model, image_url), profile:profiles(name)')
    .order('created_at', { ascending: false })
  if (error) throw new Error(error.message)
  return data as Reservation[]
}

/**
 * Create a new reservation for the currently authenticated user.
 * Retrieves the current user's ID from the session.
 */
export async function createReservation(data: ReservationInput): Promise<Reservation> {
  const { data: sessionData, error: sessionError } = await supabase.auth.getSession()
  if (sessionError) throw new Error(sessionError.message)
  const userId = sessionData.session?.user?.id
  if (!userId) throw new Error('User is not authenticated')

  const { data: created, error } = await supabase
    .from('reservations')
    .insert({ ...data, user_id: userId })
    .select()
    .single()
  if (error) throw new Error(error.message)
  return created as Reservation
}

/**
 * Cancel a reservation by setting its status to 'cancelled'.
 * Only works on reservations with status = 'pending'.
 */
export async function cancelReservation(id: string): Promise<void> {
  const { error } = await supabase
    .from('reservations')
    .update({ status: 'cancelled' })
    .eq('id', id)
    .eq('status', 'pending')
  if (error) throw new Error(error.message)
}

/**
 * Admin only — update the status of any reservation.
 */
export async function updateReservationStatus(
  id: string,
  status: ReservationStatus
): Promise<void> {
  const { error } = await supabase
    .from('reservations')
    .update({ status })
    .eq('id', id)
  if (error) throw new Error(error.message)
}

/**
 * Upload payment proof for a reservation.
 * Uploads the file to storage and saves the URL in the reservation.
 */
export async function uploadPaymentProof(reservationId: string, file: File): Promise<void> {
  const path = `payment-proofs/${reservationId}/${file.name}`
  const { error: uploadError } = await supabase.storage
    .from('car-images')
    .upload(path, file, { upsert: true })
  if (uploadError) throw new Error(uploadError.message)

  const { data: urlData } = supabase.storage.from('car-images').getPublicUrl(path)

  const { error } = await supabase
    .from('reservations')
    .update({
      payment_proof_url: urlData.publicUrl,
      payment_status: 'proof_submitted',
    })
    .eq('id', reservationId)
  if (error) throw new Error(error.message)
}

/**
 * Admin only — update the payment status of a reservation.
 */
export async function updatePaymentStatus(
  reservationId: string,
  paymentStatus: 'paid' | 'rejected'
): Promise<void> {
  const updates: Record<string, string> = { payment_status: paymentStatus }
  if (paymentStatus === 'paid') {
    updates.status = 'confirmed'
  }
  const { error } = await supabase
    .from('reservations')
    .update(updates)
    .eq('id', reservationId)
  if (error) throw new Error(error.message)
}
