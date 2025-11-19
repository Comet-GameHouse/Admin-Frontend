import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'

import { useAuth } from '@hooks'
import { supportService, type SupportRequest } from '@services/api'

import SupportContext, { type SupportContextValue } from './SupportContext'

type SupportProviderProps = {
  children: ReactNode
}

function SupportProvider({ children }: SupportProviderProps) {
  const { isAuthenticated } = useAuth()
  const [requests, setRequests] = useState<SupportRequest[]>([])
  const [loading, setLoading] = useState(true)
  const [total, setTotal] = useState(0)
  const [currentPage, setCurrentPage] = useState(1)
  const [itemsPerPage, setItemsPerPage] = useState(20)
  const [filter, setFilter] = useState<{ status?: string; type?: string }>({})

  const fetchRequests = useCallback(async () => {
    if (!isAuthenticated) {
      setLoading(false)
      return
    }

    setLoading(true)
    try {
      const response = await supportService.getSupportRequests({ ...filter, page: currentPage, limit: itemsPerPage })
      if (response.success && response.data) {
        setRequests(response.data.requests)
        setTotal(response.data.total || response.data.requests.length)
      }
    } catch (error) {
      console.error('Failed to fetch support requests:', error)
    } finally {
      setLoading(false)
    }
  }, [isAuthenticated, filter, currentPage, itemsPerPage])

  const updateStatus = useCallback(
    async (id: string, status: string) => {
      try {
        await supportService.updateSupportRequest(id, status)
        await fetchRequests()
      } catch (error) {
        console.error('Failed to update request:', error)
        throw error
      }
    },
    [fetchRequests],
  )

  useEffect(() => {
    if (isAuthenticated) {
      void fetchRequests()
    } else {
      setRequests([])
      setTotal(0)
      setLoading(false)
    }
  }, [isAuthenticated, fetchRequests])

  const value = useMemo<SupportContextValue>(
    () => ({
      requests,
      loading,
      total,
      currentPage,
      itemsPerPage,
      filter,
      fetchRequests,
      updateStatus,
      setCurrentPage,
      setItemsPerPage,
      setFilter,
    }),
    [requests, loading, total, currentPage, itemsPerPage, filter, fetchRequests, updateStatus],
  )

  return <SupportContext.Provider value={value}>{children}</SupportContext.Provider>
}

export default SupportProvider

