import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { Card, CardHeader, CardTitle, CardContent, Button } from '@components'
import { adminService, type User, type ActivityLog } from '@services/api/adminService'

function UserDetailPage() {
  const { id } = useParams()
  const [user, setUser] = useState<User | null>(null)
  const [activity, setActivity] = useState<ActivityLog[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (id) {
      fetchUser()
    }
  }, [id])

  const fetchUser = async () => {
    if (!id) return
    setLoading(true)
    try {
      const response = await adminService.getUser(id)
      if (response.success && response.data) {
        setUser(response.data.user)
        setActivity(response.data.activity || [])
      }
    } catch (error) {
      console.error('Failed to fetch user:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return <div className="text-slate-400">Loading user details...</div>
  }

  if (!user) {
    return <div className="text-rose-400">User not found</div>
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <Link to="/users" className="text-sm text-cyan-400 hover:text-cyan-300 mb-2 inline-block">
            ← Back to Users
          </Link>
          <h1 className="text-2xl font-bold text-slate-100">{user.displayName}</h1>
          <p className="text-sm text-slate-400 mt-1">User details and activity</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card variant="elevated">
          <CardHeader>
            <CardTitle>User Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="text-xs text-slate-400">Display Name</label>
              <p className="text-slate-200">{user.displayName}</p>
            </div>
            <div>
              <label className="text-xs text-slate-400">Email</label>
              <p className="text-slate-200">{user.email}</p>
            </div>
            {user.username && (
              <div>
                <label className="text-xs text-slate-400">Username</label>
                <p className="text-slate-200">@{user.username}</p>
              </div>
            )}
            <div>
              <label className="text-xs text-slate-400">Role</label>
              <p className="text-slate-200 capitalize">{user.role}</p>
            </div>
            <div>
              <label className="text-xs text-slate-400">Status</label>
              <p className="text-slate-200">{user.isVerified ? 'Verified' : 'Unverified'}</p>
            </div>
            <div>
              <label className="text-xs text-slate-400">Joined</label>
              <p className="text-slate-200">{new Date(user.createdAt).toLocaleString()}</p>
            </div>
            {user.lastSignInAt && (
              <div>
                <label className="text-xs text-slate-400">Last Sign In</label>
                <p className="text-slate-200">{new Date(user.lastSignInAt).toLocaleString()}</p>
              </div>
            )}
          </CardContent>
        </Card>

        <Card variant="elevated">
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
          </CardHeader>
          <CardContent>
            {activity.length === 0 ? (
              <p className="text-slate-400 text-sm">No activity logs found</p>
            ) : (
              <div className="space-y-3">
                {activity.slice(0, 10).map((log) => (
                  <div key={log.id} className="border-b border-slate-800 pb-3 last:border-0">
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="text-sm text-slate-200">{log.action}</p>
                        {log.details && <p className="text-xs text-slate-400 mt-1">{log.details}</p>}
                      </div>
                      <span className="text-xs text-slate-500">{new Date(log.createdAt).toLocaleString()}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default UserDetailPage

