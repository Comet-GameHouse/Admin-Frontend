import { createContext } from 'react'

import type { SupportRequest } from '@services/api'

export type SupportContextValue = {
  requests: SupportRequest[]
  loading: boolean
  total: number
  currentPage: number
  itemsPerPage: number
  filter: { status?: string; type?: string }
  fetchRequests: () => Promise<void>
  updateStatus: (id: string, status: string) => Promise<void>
  setCurrentPage: (page: number) => void
  setItemsPerPage: (itemsPerPage: number) => void
  setFilter: (filter: { status?: string; type?: string }) => void
}

const SupportContext = createContext<SupportContextValue | undefined>(undefined)

export default SupportContext

