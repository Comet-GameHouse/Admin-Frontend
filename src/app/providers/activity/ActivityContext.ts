import { createContext } from 'react'

import type { ActivityLog } from '@services/api'

export type ActivityContextValue = {
  logs: ActivityLog[]
  loading: boolean
  total: number
  currentPage: number
  itemsPerPage: number
  userIdFilter: string
  fetchLogs: () => Promise<void>
  setCurrentPage: (page: number) => void
  setItemsPerPage: (itemsPerPage: number) => void
  setUserIdFilter: (filter: string) => void
}

const ActivityContext = createContext<ActivityContextValue | undefined>(undefined)

export default ActivityContext

