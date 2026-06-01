import { createContext, useContext, useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import type { Session } from '@supabase/supabase-js'
import type { Profile } from '../types'
import { onAuthStateChange, getSession } from '../services/authService'
import { supabase } from '../lib/supabaseClient'

interface AuthContextValue {
  session: Session | null
  profile: Profile | null
  loading: boolean
}

const AuthContext = createContext<AuthContextValue>({
  session: null,
  profile: null,
  loading: true,
})

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null)
  const [profile, setProfile] = useState<Profile | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Initialize session
    getSession().then((s) => {
      setSession(s)
      if (s?.user) fetchProfile(s.user.id)
      else setLoading(false)
    })

    // Listen for auth state changes
    const subscription = onAuthStateChange((s) => {
      setSession(s)
      if (s?.user) fetchProfile(s.user.id)
      else {
        setProfile(null)
        setLoading(false)
      }
    })

    return () => subscription.unsubscribe()
  }, [])

  async function fetchProfile(userId: string) {
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', userId)
      .single()
    console.log('[AuthContext] fetchProfile result:', { data, error, userId })
    setProfile(data as Profile | null)
    setLoading(false)
  }

  return (
    <AuthContext.Provider value={{ session, profile, loading }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}
