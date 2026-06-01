import { useEffect } from 'react'
import { useQueryClient } from '@tanstack/react-query'
import { supabase } from '../lib/supabaseClient'
import { useAuth } from '../contexts/AuthContext'

export function useRealtimeReservations() {
  const queryClient = useQueryClient()
  const { profile } = useAuth()
  const isAdmin = profile?.role === 'admin'

  useEffect(() => {
    // Only subscribe when user is admin
    if (!isAdmin) return

    const channel = supabase
      .channel('realtime:reservations')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'reservations' }, () => {
        queryClient.invalidateQueries({ queryKey: ['reservations', 'all'] })
        queryClient.invalidateQueries({ queryKey: ['reservations', 'mine'] })
      })
      .subscribe()

    return () => {
      supabase.removeChannel(channel)
    }
  }, [queryClient, isAdmin])
}
