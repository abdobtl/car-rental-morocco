import { useEffect } from 'react'
import { useQueryClient } from '@tanstack/react-query'
import { supabase } from '../lib/supabaseClient'

export function useRealtimeCars() {
  const queryClient = useQueryClient()

  useEffect(() => {
    const channel = supabase
      .channel('realtime:cars')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'cars' }, () => {
        queryClient.invalidateQueries({ queryKey: ['cars'] })
      })
      .subscribe()

    return () => {
      supabase.removeChannel(channel)
    }
  }, [queryClient])
}
