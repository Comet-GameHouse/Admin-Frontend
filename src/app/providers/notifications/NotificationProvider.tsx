import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'

import { useAuth } from '@hooks'
import { notificationService, type Notification } from '@services/api'

import NotificationContext, { type NotificationContextValue } from './NotificationContext'

type NotificationProviderProps = {
  children: ReactNode
}

function NotificationProvider({ children }: NotificationProviderProps) {
  const { isAuthenticated } = useAuth()
  const [notifications, setNotifications] = useState<Notification[]>([])
  const [loading, setLoading] = useState(true)
  const [total, setTotal] = useState(0)
  const [currentPage, setCurrentPage] = useState(1)
  const [itemsPerPage, setItemsPerPage] = useState(20)

  const fetchNotifications = useCallback(async () => {
    if (!isAuthenticated) {
      setLoading(false)
      return
    }

    setLoading(true)
    try {
      const response = await notificationService.getNotifications({ page: currentPage, limit: itemsPerPage })
      if (response.success && response.data) {
        setNotifications(response.data.notifications)
        setTotal(response.data.total || response.data.notifications.length)
      }
    } catch (error) {
      console.error('Failed to fetch notifications:', error)
    } finally {
      setLoading(false)
    }
  }, [isAuthenticated, currentPage, itemsPerPage])

  const createNotification = useCallback(
    async (data: { title: string; message: string; type: string; targetAudience: string }) => {
      try {
        await notificationService.createNotification(data)
        await fetchNotifications()
      } catch (error) {
        console.error('Failed to create notification:', error)
        throw error
      }
    },
    [fetchNotifications],
  )

  const sendNotification = useCallback(
    async (id: string) => {
      try {
        await notificationService.sendNotification(id)
        await fetchNotifications()
      } catch (error) {
        console.error('Failed to send notification:', error)
        throw error
      }
    },
    [fetchNotifications],
  )

  useEffect(() => {
    if (isAuthenticated) {
      void fetchNotifications()
    } else {
      setNotifications([])
      setTotal(0)
      setLoading(false)
    }
  }, [isAuthenticated, fetchNotifications])

  const value = useMemo<NotificationContextValue>(
    () => ({
      notifications,
      loading,
      total,
      currentPage,
      itemsPerPage,
      fetchNotifications,
      createNotification,
      sendNotification,
      setCurrentPage,
      setItemsPerPage,
    }),
    [notifications, loading, total, currentPage, itemsPerPage, fetchNotifications, createNotification, sendNotification],
  )

  return <NotificationContext.Provider value={value}>{children}</NotificationContext.Provider>
}

export default NotificationProvider

