import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'

import { useAuth } from '@hooks'
import { communityService, type CommunityEvent } from '@services/api'

import CommunityContext, { type CommunityContextValue } from './CommunityContext'

type CommunityProviderProps = {
  children: ReactNode
}

function CommunityProvider({ children }: CommunityProviderProps) {
  const { isAuthenticated } = useAuth()
  const [events, setEvents] = useState<CommunityEvent[]>([])
  const [loading, setLoading] = useState(true)

  const fetchEvents = useCallback(async () => {
    if (!isAuthenticated) {
      setLoading(false)
      return
    }

    setLoading(true)
    try {
      const response = await communityService.getCommunityEvents()
      if (response.success && response.data) {
        setEvents(response.data.events)
      }
    } catch (error) {
      console.error('Failed to fetch events:', error)
    } finally {
      setLoading(false)
    }
  }, [isAuthenticated])

  const createEvent = useCallback(
    async (data: { title: string; detail: string; prizeCoins?: number; eventDate?: string; isActive?: boolean }) => {
      try {
        await communityService.createCommunityEvent(data)
        await fetchEvents()
      } catch (error) {
        console.error('Failed to create event:', error)
        throw error
      }
    },
    [fetchEvents],
  )

  const updateEvent = useCallback(
    async (id: string, data: Partial<CommunityEvent>) => {
      try {
        await communityService.updateCommunityEvent(id, data)
        await fetchEvents()
      } catch (error) {
        console.error('Failed to update event:', error)
        throw error
      }
    },
    [fetchEvents],
  )

  const deleteEvent = useCallback(
    async (id: string) => {
      try {
        await communityService.deleteCommunityEvent(id)
        await fetchEvents()
      } catch (error) {
        console.error('Failed to delete event:', error)
        throw error
      }
    },
    [fetchEvents],
  )

  useEffect(() => {
    if (isAuthenticated) {
      void fetchEvents()
    } else {
      setEvents([])
      setLoading(false)
    }
  }, [isAuthenticated, fetchEvents])

  const value = useMemo<CommunityContextValue>(
    () => ({
      events,
      loading,
      fetchEvents,
      createEvent,
      updateEvent,
      deleteEvent,
    }),
    [events, loading, fetchEvents, createEvent, updateEvent, deleteEvent],
  )

  return <CommunityContext.Provider value={value}>{children}</CommunityContext.Provider>
}

export default CommunityProvider

