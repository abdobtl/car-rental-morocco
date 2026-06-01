import { createContext, useContext, useEffect, useState, useMemo } from 'react'
import type { ReactNode } from 'react'
import type { Notification } from '../types'
import { getMyNotifications, markAsRead as markAsReadService, subscribeToNotifications } from '../services/notificationService'
import { useAuth } from './AuthContext'

interface NotificationContextValue {
  notifications: Notification[]
  unreadCount: number
  markRead: (id: string) => Promise<void>
  refresh: () => Promise<void>
}

const NotificationContext = createContext<NotificationContextValue>({
  notifications: [],
  unreadCount: 0,
  markRead: async () => {},
  refresh: async () => {},
})

export function NotificationProvider({ children }: { children: ReactNode }) {
  const { session } = useAuth()
  const [notifications, setNotifications] = useState<Notification[]>([])

  const unreadCount = useMemo(
    () => notifications.filter((n) => !n.is_read).length,
    [notifications]
  )

  async function refresh() {
    if (!session) return
    try {
      const data = await getMyNotifications()
      setNotifications(data)
    } catch {
      // silently fail
    }
  }

  async function markRead(id: string) {
    await markAsReadService(id)
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, is_read: true } : n))
    )
  }

  useEffect(() => {
    if (!session?.user?.id) {
      setNotifications([])
      return
    }
    refresh()
    const unsubscribe = subscribeToNotifications(session.user.id, (newNotif) => {
      setNotifications((prev) => [newNotif, ...prev])
    })
    return unsubscribe
  }, [session?.user?.id])

  return (
    <NotificationContext.Provider value={{ notifications, unreadCount, markRead, refresh }}>
      {children}
    </NotificationContext.Provider>
  )
}

export function useNotifications() {
  return useContext(NotificationContext)
}
