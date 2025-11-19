import { createContext } from 'react'

import type { CommunityEvent } from '@services/api'

export type CommunityContextValue = {
  events: CommunityEvent[]
  loading: boolean
  fetchEvents: () => Promise<void>
  createEvent: (data: { title: string; detail: string; prizeCoins?: number; eventDate?: string; isActive?: boolean }) => Promise<void>
  updateEvent: (id: string, data: Partial<CommunityEvent>) => Promise<void>
  deleteEvent: (id: string) => Promise<void>
}

const CommunityContext = createContext<CommunityContextValue | undefined>(undefined)

export default CommunityContext

