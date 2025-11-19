import { useEffect, useState } from 'react'
import { Card, CardHeader, CardTitle, CardContent } from '@components'
import { adminService } from '@services/api/adminService'

function MonitoringPage() {
  const [metrics, setMetrics] = useState<Record<string, any> | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchMetrics()
    const interval = setInterval(fetchMetrics, 30000) // Refresh every 30 seconds
    return () => clearInterval(interval)
  }, [])

  const fetchMetrics = async () => {
    try {
      const response = await adminService.getSystemMetrics()
      if (response.success && response.data) {
        setMetrics(response.data.metrics)
      }
    } catch (error) {
      console.error('Failed to fetch metrics:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return <div className="text-slate-400">Loading metrics...</div>
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-100">System Monitoring</h1>
        <p className="text-sm text-slate-400 mt-1">Real-time system metrics and health status</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {metrics &&
          Object.entries(metrics).map(([key, value]) => (
            <Card key={key} variant="elevated">
              <CardHeader>
                <CardTitle className="text-sm font-medium text-slate-400 capitalize">{key.replace(/_/g, ' ')}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-slate-100">
                  {typeof value === 'object' ? JSON.stringify(value, null, 2) : String(value)}
                </div>
              </CardContent>
            </Card>
          ))}
      </div>

      {!metrics && (
        <Card variant="elevated">
          <CardContent>
            <p className="text-slate-400 text-center py-8">No metrics available</p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}

export default MonitoringPage

