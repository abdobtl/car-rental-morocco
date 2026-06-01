import { supabase } from '../lib/supabaseClient'
import type { Notification } from '../types'

/**
 * Fetch all notifications for the currently authenticated user,
 * ordered by created_at descending.
 */
export async function getMyNotifications(): Promise<Notification[]> {
  const { data, error } = await supabase
    .from('notifications')
    .select('*')
    .order('created_at', { ascending: false })
  if (error) throw new Error(error.message)
  return data as Notification[]
}

/**
 * Mark a notification as read.
 */
export async function markAsRead(id: string): Promise<void> {
  const { error } = await supabase
    .from('notifications')
    .update({ is_read: true })
    .eq('id', id)
  if (error) throw new Error(error.message)
}

/**
 * Subscribe to new notifications for a specific user via Supabase Realtime.
 * Calls onNew whenever a new notification is inserted for the given userId.
 * Returns an unsubscribe function for cleanup.
 */
export function subscribeToNotifications(
  userId: string,
  onNew: (n: Notification) => void
): () => void {
  const channel = supabase
    .channel(`notifications:${userId}`)
    .on(
      'postgres_changes',
      {
        event: 'INSERT',
        schema: 'public',
        table: 'notifications',
        filter: `user_id=eq.${userId}`,
      },
      (payload) => {
        onNew(payload.new as Notification)
      }
    )
    .subscribe()

  return () => {
    supabase.removeChannel(channel)
  }
}
