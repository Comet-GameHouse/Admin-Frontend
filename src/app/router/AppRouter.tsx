import { Routes, Route, Navigate } from 'react-router-dom'
import { useAuth } from '@hooks'
import AdminLayout from '@layouts/AdminLayout'
import SignInPage from '@pages/auth/SignInPage'
import DashboardPage from '@pages/dashboard/DashboardPage'
import UsersPage from '@pages/users/UsersPage'
import UserDetailPage from '@pages/users/UserDetailPage'
import SupportRequestsPage from '@pages/support/SupportRequestsPage'
import NotificationsPage from '@pages/notifications/NotificationsPage'
import MonitoringPage from '@pages/monitoring/MonitoringPage'
import ActivityLogsPage from '@pages/activity/ActivityLogsPage'
import CommunityPage from '@pages/community/CommunityPage'
import GamesPage from '@pages/games/GamesPage'

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, isLoading } = useAuth()

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-slate-400">Loading...</p>
      </div>
    )
  }

  if (!isAuthenticated) {
    return <Navigate to="/sign-in" replace />
  }

  return <>{children}</>
}

function AppRouter() {
  return (
    <Routes>
      <Route path="/sign-in" element={<SignInPage />} />
      <Route
        path="/"
        element={
          <ProtectedRoute>
            <AdminLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<DashboardPage />} />
        <Route path="users" element={<UsersPage />} />
        <Route path="users/:id" element={<UserDetailPage />} />
        <Route path="support" element={<SupportRequestsPage />} />
        <Route path="notifications" element={<NotificationsPage />} />
        <Route path="community" element={<CommunityPage />} />
        <Route path="games" element={<GamesPage />} />
        <Route path="monitoring" element={<MonitoringPage />} />
        <Route path="activity" element={<ActivityLogsPage />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default AppRouter

