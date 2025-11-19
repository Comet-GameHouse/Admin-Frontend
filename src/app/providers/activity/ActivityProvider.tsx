import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'

import { useAuth } from '@hooks'
import { activityService, type ActivityLog } from '@services/api'

import ActivityContext, { type ActivityContextValue } from './ActivityContext'

type ActivityProviderProps = {
  children: ReactNode
}

function ActivityProvider({ children }: ActivityProviderProps) {
  const { isAuthenticated } = useAuth()
  const [logs, setLogs] = useState<ActivityLog[]>([])
  const [loading, setLoading] = useState(true)
  const [total, setTotal] = useState(0)
  const [currentPage, setCurrentPage] = useState(1)
  const [itemsPerPage, setItemsPerPage] = useState(50)
  const [userIdFilter, setUserIdFilter] = useState('')

  const fetchLogs = useCallback(async () => {
    if (!isAuthenticated) {
      setLoading(false)
      return
    }

    setLoading(true)
    try {
      const response = await activityService.getActivityLogs({
        page: currentPage,
        limit: itemsPerPage,
        userId: userIdFilter || undefined,
      })
      if (response.success && response.data) {
        setLogs(response.data.logs)
        setTotal(response.data.total)
      }
    } catch (error) {
      console.error('Failed to fetch activity logs:', error)
    } finally {
      setLoading(false)
    }
  }, [isAuthenticated, currentPage, itemsPerPage, userIdFilter])

  useEffect(() => {
    if (isAuthenticated) {
      void fetchLogs()
    } else {
      setLogs([])
      setTotal(0)
      setLoading(false)
    }
  }, [isAuthenticated, fetchLogs])

  const value = useMemo<ActivityContextValue>(
    () => ({
      logs,
      loading,
      total,
      currentPage,
      itemsPerPage,
      userIdFilter,
      fetchLogs,
      setCurrentPage,
      setItemsPerPage,
      setUserIdFilter,
    }),
    [logs, loading, total, currentPage, itemsPerPage, userIdFilter, fetchLogs],
  )

  return <ActivityContext.Provider value={value}>{children}</ActivityContext.Provider>
}

export default ActivityProvider

