import { Navigate } from 'react-router-dom'
import type { ReactNode } from 'react'
import { useAuth } from '../contexts/AuthContext'

interface ProtectedRouteProps {
  children: ReactNode
  role?: 'user' | 'admin'
}

export function ProtectedRoute({ children, role }: ProtectedRouteProps) {
  const { session, profile, loading } = useAuth()

  // Show nothing while auth is loading
  if (loading) return null

  // Not authenticated → redirect to login
  if (!session) return <Navigate to="/login" replace />

  // Admin route but user is not admin → redirect to home
  if (role === 'admin' && profile?.role !== 'admin') {
    return <Navigate to="/" replace />
  }

  return <>{children}</>
}
