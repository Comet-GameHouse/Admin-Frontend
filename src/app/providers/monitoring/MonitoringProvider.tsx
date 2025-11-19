import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'

import { useAuth } from '@hooks'
import { monitoringService } from '@services/api'

import MonitoringContext, { type MonitoringContextValue } from './MonitoringContext'

type MonitoringProviderProps = {
  children: ReactNode
}

function MonitoringProvider({ children }: MonitoringProviderProps) {
  const { isAuthenticated } = useAuth()
  const [metrics, setMetrics] = useState<Record<string, any> | null>(null)
  const [loading, setLoading] = useState(true)

  const fetchMetrics = useCallback(async () => {
    if (!isAuthenticated) {
      setLoading(false)
      return
    }

    try {
      const response = await monitoringService.getSystemMetrics()
      if (response.success && response.data) {
        setMetrics(response.data.metrics)
      }
    } catch (error) {
      console.error('Failed to fetch metrics:', error)
    } finally {
      setLoading(false)
    }
  }, [isAuthenticated])

  useEffect(() => {
    if (!isAuthenticated) {
      setLoading(false)
      return
    }

    void fetchMetrics()
    const interval = setInterval(() => {
      void fetchMetrics()
    }, 30000) // Refresh every 30 seconds
    return () => clearInterval(interval)
  }, [isAuthenticated, fetchMetrics])

  const value = useMemo<MonitoringContextValue>(
    () => ({
      metrics,
      loading,
      fetchMetrics,
    }),
    [metrics, loading, fetchMetrics],
  )

  return <MonitoringContext.Provider value={value}>{children}</MonitoringContext.Provider>
}

export default MonitoringProvider

