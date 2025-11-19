import { Link, Outlet, useLocation } from 'react-router-dom'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import type { IconProp } from '@fortawesome/fontawesome-svg-core'

import { useAuth } from '@hooks'
import cn from '@lib/cn'

const NAV_ITEMS: Array<{ path: string; label: string; icon: IconProp }> = [
  { path: '/', label: 'Dashboard', icon: 'chart-line' },
  { path: '/users', label: 'Users', icon: 'users' },
  { path: '/support', label: 'Support', icon: 'headset' },
  { path: '/notifications', label: 'Notifications', icon: 'bell' },
  { path: '/community', label: 'Community', icon: 'users' },
  { path: '/games', label: 'Games', icon: 'gamepad' },
  { path: '/monitoring', label: 'Monitoring', icon: 'gauge-high' },
  { path: '/activity', label: 'Activity Logs', icon: 'clock-rotate-left' },
]

function AdminLayout() {
  const location = useLocation()
  const { user, logout } = useAuth()

  return (
    <div className="flex h-screen bg-slate-950">
      {/* Sidebar */}
      <aside className="w-64 border-r border-slate-800 bg-slate-900 flex flex-col">
        <div className="p-6 border-b border-slate-800">
          <h1 className="text-xl font-bold text-cyan-400">Comet Admin</h1>
          <p className="text-xs text-slate-400 mt-1">Control Panel</p>
        </div>
        <nav className="flex-1 p-4 space-y-1 overflow-y-auto scrollbar-thin">
          {NAV_ITEMS.map((item) => {
            const isActive = location.pathname === item.path
            return (
              <Link
                key={item.path}
                to={item.path}
                className={cn(
                  'flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors',
                  isActive
                    ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30'
                    : 'text-slate-300 hover:bg-slate-800 hover:text-slate-100',
                )}
              >
                <FontAwesomeIcon icon={item.icon} className="w-4" />
                {item.label}
              </Link>
            )
          })}
        </nav>
        <div className="p-4 border-t border-slate-800">
          <div className="mb-3 px-4 py-2 text-sm">
            <p className="text-slate-200 font-medium">{user?.displayName}</p>
            <p className="text-xs text-slate-400">{user?.email}</p>
          </div>
          <button
            onClick={logout}
            className="w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium text-slate-300 hover:bg-slate-800 hover:text-slate-100 transition-colors"
          >
            <FontAwesomeIcon icon="right-from-bracket" className="w-4" />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto scrollbar-thin">
        <div className="p-6">
          <Outlet />
        </div>
      </main>
    </div>
  )
}

export default AdminLayout

