import { useEffect, useState } from 'react'
import { Card, CardHeader, CardTitle, CardContent } from '@components'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { adminService, type DashboardStats } from '@services/api/adminService'
import { Link } from 'react-router-dom'

function DashboardPage() {
  const [stats, setStats] = useState<DashboardStats | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await adminService.getDashboardStats()
        if (response.success && response.data) {
          setStats(response.data)
        }
      } catch (error) {
        console.error('Failed to fetch dashboard stats:', error)
      } finally {
        setLoading(false)
      }
    }
    fetchStats()
  }, [])

  if (loading) {
    return <div className="text-slate-400">Loading dashboard...</div>
  }

  if (!stats) {
    return <div className="text-rose-400">Failed to load dashboard data</div>
  }

  const statCards = [
    {
      title: 'Total Users',
      value: stats.totalUsers.toLocaleString(),
      icon: 'users',
      color: 'text-cyan-400',
      link: '/users',
    },
    {
      title: 'Active Users',
      value: stats.activeUsers.toLocaleString(),
      icon: 'user-check',
      color: 'text-emerald-400',
    },
    {
      title: 'New Users Today',
      value: stats.newUsersToday.toLocaleString(),
      icon: 'user-plus',
      color: 'text-blue-400',
    },
    {
      title: 'Support Requests',
      value: stats.totalSupportRequests.toLocaleString(),
      icon: 'headset',
      color: 'text-amber-400',
      link: '/support',
      badge: stats.openSupportRequests > 0 ? stats.openSupportRequests : undefined,
    },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-100">Dashboard</h1>
        <p className="text-sm text-slate-400 mt-1">Overview of system metrics and activity</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((card) => {
          const content = (
            <Card variant="elevated" className="hover:border-cyan-500/50 transition-colors">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-sm font-medium text-slate-400">{card.title}</CardTitle>
                  <FontAwesomeIcon icon={card.icon} className={card.color} />
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-bold text-slate-100">{card.value}</span>
                  {card.badge && (
                    <span className="text-xs px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-400">
                      {card.badge} open
                    </span>
                  )}
                </div>
              </CardContent>
            </Card>
          )

          return card.link ? (
            <Link key={card.title} to={card.link} className="block">
              {content}
            </Link>
          ) : (
            <div key={card.title}>{content}</div>
          )
        })}
      </div>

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

