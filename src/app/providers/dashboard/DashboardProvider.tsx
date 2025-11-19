import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'

import { useAuth } from '@hooks'
import { dashboardService, type DashboardStats } from '@services/api'

import DashboardContext, { type DashboardContextValue } from './DashboardContext'

type DashboardProviderProps = {
  children: ReactNode
}

function DashboardProvider({ children }: DashboardProviderProps) {
  const { isAuthenticated } = useAuth()
  const [stats, setStats] = useState<DashboardStats | null>(null)
  const [loading, setLoading] = useState(true)

  const fetchStats = useCallback(async () => {
    if (!isAuthenticated) {
      setLoading(false)
      return
    }

    try {
      const response = await dashboardService.getDashboardStats()
      if (response.success && response.data) {
        setStats(response.data)
      }
    } catch (error) {
      console.error('Failed to fetch dashboard stats:', error)
    } finally {
      setLoading(false)
    }
  }, [isAuthenticated])

  useEffect(() => {
    if (isAuthenticated) {
      void fetchStats()
    } else {
      setStats(null)
      setLoading(false)
    }
  }, [isAuthenticated, fetchStats])

  const value = useMemo<DashboardContextValue>(
    () => ({
      stats,
      loading,
      fetchStats,
    }),
    [stats, loading, fetchStats],
  )

  return <DashboardContext.Provider value={value}>{children}</DashboardContext.Provider>
}

export default DashboardProvider

