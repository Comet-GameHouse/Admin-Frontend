import { Link } from 'react-router-dom'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'

import { Card, CardContent, CardHeader, CardTitle } from '@components'
import type { DashboardStats } from '@services/api'

type StatsCardsProps = {
  stats: DashboardStats
}

function StatsCards({ stats }: StatsCardsProps) {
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
                  <span className="text-xs px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-400">{card.badge} open</span>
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
  )
}

export default StatsCards

