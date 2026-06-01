import { supabase } from '../lib/supabaseClient'
import type { Profile, UserRole, UserStatus } from '../types'

/**
 * Admin only — fetch all user profiles ordered by created_at descending.
 */
export async function getAllUsers(): Promise<Profile[]> {
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .order('created_at', { ascending: false })
  if (error) throw new Error(error.message)
  return data as Profile[]
}

/**
 * Admin only — update the role of a user profile.
 */
export async function updateUserRole(id: string, role: UserRole): Promise<void> {
  const { error } = await supabase
    .from('profiles')
    .update({ role })
    .eq('id', id)
  if (error) throw new Error(error.message)
}

/**
 * Admin only — update the status of a user profile.
 */
export async function updateUserStatus(id: string, status: UserStatus): Promise<void> {
  const { error } = await supabase
    .from('profiles')
    .update({ status })
    .eq('id', id)
  if (error) throw new Error(error.message)
}
