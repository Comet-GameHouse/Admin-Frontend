import { Card, CardContent, CardHeader, CardTitle } from '@components'

import { useDashboard } from '@providers'

import { StatsCards } from './components'

function DashboardPage() {
  const { stats, loading } = useDashboard()

  if (loading) {
    return <div className="text-slate-400">Loading dashboard...</div>
  }

  if (!stats) {
    return <div className="text-rose-400">Failed to load dashboard data</div>
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-100">Dashboard</h1>
        <p className="text-sm text-slate-400 mt-1">Overview of system metrics and activity</p>
      </div>

      <StatsCards stats={stats} />

      <Card variant="elevated">
        <CardHeader>
          <CardTitle>System Status</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-3">
            <div
              className={`w-3 h-3 rounded-full ${
                stats.systemStatus === 'operational'
                  ? 'bg-emerald-400'
                  : stats.systemStatus === 'degraded'
                    ? 'bg-amber-400'
                    : 'bg-rose-400'
              }`}
            />
            <span className="text-slate-200 capitalize">{stats.systemStatus}</span>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default DashboardPage
