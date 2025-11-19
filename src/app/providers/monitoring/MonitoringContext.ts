import { createContext } from 'react'

export type MonitoringContextValue = {
  metrics: Record<string, any> | null
  loading: boolean
  fetchMetrics: () => Promise<void>
}

const MonitoringContext = createContext<MonitoringContextValue | undefined>(undefined)

export default MonitoringContext

