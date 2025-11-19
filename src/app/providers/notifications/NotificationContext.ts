import { createContext } from 'react'

import type { Notification } from '@services/api'

export type NotificationContextValue = {
  notifications: Notification[]
  loading: boolean
  total: number
  currentPage: number
  itemsPerPage: number
  fetchNotifications: () => Promise<void>
  createNotification: (data: { title: string; message: string; type: string; targetAudience: string }) => Promise<void>
  sendNotification: (id: string) => Promise<void>
  setCurrentPage: (page: number) => void
  setItemsPerPage: (itemsPerPage: number) => void
}

const NotificationContext = createContext<NotificationContextValue | undefined>(undefined)

export default NotificationContext

