import { createContext } from 'react'

import type { DashboardStats } from '@services/api'

export type DashboardContextValue = {
  stats: DashboardStats | null
  loading: boolean
  fetchStats: () => Promise<void>
}

const DashboardContext = createContext<DashboardContextValue | undefined>(undefined)

export default DashboardContext

