import { supabase } from '../lib/supabaseClient'

/**
 * Sign up a new user with name, email, and password.
 * Throws an error if sign-up fails.
 */
export async function signUp(name: string, email: string, password: string): Promise<void> {
  const { error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: { name },
    },
  })
  if (error) throw new Error(error.message)
}

/**
 * Sign in an existing user with email and password.
 * Throws an error if sign-in fails.
 */
export async function signIn(email: string, password: string): Promise<void> {
  const { error } = await supabase.auth.signInWithPassword({ email, password })
  if (error) throw new Error(error.message)
}

/**
 * Sign out the currently authenticated user.
 */
export async function signOut(): Promise<void> {
  const { error } = await supabase.auth.signOut()
  if (error) throw new Error(error.message)
}

/**
 * Get the current session, or null if not authenticated.
 */
export async function getSession() {
  const { data, error } = await supabase.auth.getSession()
  if (error) throw new Error(error.message)
  return data.session
}

/**
 * Subscribe to auth state changes.
 * Returns the subscription object for cleanup.
 */
export function onAuthStateChange(callback: (session: import('@supabase/supabase-js').Session | null) => void): { unsubscribe: () => void } {
  const { data } = supabase.auth.onAuthStateChange((_event, session) => {
    callback(session)
  })
  return data.subscription
}
