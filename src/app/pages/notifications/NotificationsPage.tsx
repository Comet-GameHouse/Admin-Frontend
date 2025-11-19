import { useEffect, useState } from 'react'
import { Card, CardHeader, CardTitle, CardContent, Button, Input, Pagination, Loading } from '@components'
import { adminService, type Notification } from '@services/api/adminService'

function NotificationsPage() {
  const [notifications, setNotifications] = useState<Notification[]>([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [page, setPage] = useState(1)
  const [itemsPerPage, setItemsPerPage] = useState(20)
  const [total, setTotal] = useState(0)
  const [formData, setFormData] = useState({
    title: '',
    message: '',
    type: 'info',
    targetAudience: 'all',
  })

  useEffect(() => {
    fetchNotifications()
  }, [page, itemsPerPage])

  const fetchNotifications = async () => {
    setLoading(true)
    try {
      const response = await adminService.getNotifications({ page, limit: itemsPerPage })
      if (response.success && response.data) {
        setNotifications(response.data.notifications)
        setTotal(response.data.total || response.data.notifications.length)
      }
    } catch (error) {
      console.error('Failed to fetch notifications:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      const response = await adminService.createNotification(formData)
      if (response.success) {
        setShowForm(false)
        setFormData({ title: '', message: '', type: 'info', targetAudience: 'all' })
        fetchNotifications()
      }
    } catch (error) {
      console.error('Failed to create notification:', error)
    }
  }

  const handleSend = async (id: string) => {
    try {
      await adminService.sendNotification(id)
      fetchNotifications()
    } catch (error) {
      console.error('Failed to send notification:', error)
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-100">Global Notifications</h1>
          <p className="text-sm text-slate-400 mt-1">Create and send notifications to users</p>
        </div>
        <Button variant="primary" onClick={() => setShowForm(!showForm)}>
          {showForm ? 'Cancel' : 'Create Notification'}
        </Button>
      </div>

      {showForm && (
        <Card variant="elevated">
          <CardHeader>
            <CardTitle>Create Notification</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <Input
                label="Title"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                required
              />
              <div>
                <label className="text-sm font-medium text-slate-300 mb-2 block">Message</label>
                <textarea
                  className="w-full h-32 rounded-lg border border-slate-700 bg-slate-900 px-4 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/50"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  required
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-slate-300 mb-2 block">Type</label>
                  <select
                    className="w-full h-10 rounded-lg border border-slate-700 bg-slate-900 px-4 text-sm text-slate-100 focus:border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/50"
                    value={formData.type}
                    onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                  >
                    <option value="info">Info</option>
                    <option value="success">Success</option>
                    <option value="warning">Warning</option>
                    <option value="error">Error</option>
                  </select>
                </div>
                <div>
                  <label className="text-sm font-medium text-slate-300 mb-2 block">Target Audience</label>
                  <select
                    className="w-full h-10 rounded-lg border border-slate-700 bg-slate-900 px-4 text-sm text-slate-100 focus:border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/50"
                    value={formData.targetAudience}
                    onChange={(e) => setFormData({ ...formData, targetAudience: e.target.value })}
                  >
                    <option value="all">All Users</option>
                    <option value="verified">Verified Only</option>
                    <option value="unverified">Unverified Only</option>
                  </select>
                </div>
              </div>
              <Button type="submit" variant="primary">
                Create
              </Button>
            </form>
          </CardContent>
        </Card>
      )}

      <Card variant="elevated">
        <CardHeader>
          <CardTitle>Notifications</CardTitle>
        </CardHeader>
        <CardContent>
          {loading ? (
            <Loading message="Loading notifications..." />
          ) : notifications.length === 0 ? (
            <div className="text-slate-400 py-8 text-center">No notifications created</div>
          ) : (
            <div className="space-y-4">
              {notifications.map((notification) => (
                <Card key={notification.id} variant="outline" className="p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <span
                          className={`text-xs px-2 py-1 rounded-full ${
                            notification.type === 'error'
                              ? 'bg-rose-500/20 text-rose-400'
                              : notification.type === 'warning'
                                ? 'bg-amber-500/20 text-amber-400'
                                : notification.type === 'success'
                                  ? 'bg-emerald-500/20 text-emerald-400'
                                  : 'bg-blue-500/20 text-blue-400'
                          }`}
                        >
                          {notification.type}
                        </span>
                        <span className="text-xs text-slate-400 capitalize">{notification.targetAudience}</span>
                        <span className="text-xs text-slate-500">
                          {notification.sentAt ? `Sent: ${new Date(notification.sentAt).toLocaleString()}` : 'Not sent'}
                        </span>
                      </div>
                      <h3 className="text-sm font-semibold text-slate-200 mb-1">{notification.title}</h3>
                      <p className="text-sm text-slate-300">{notification.message}</p>
                    </div>
                    {!notification.sentAt && (
                      <Button variant="success" size="sm" onClick={() => handleSend(notification.id)} className="ml-4">
                        Send
                      </Button>
                    )}
                  </div>
                </Card>
              ))}
            </div>
          )}

          {/* Pagination */}
          {notifications.length > 0 && (
            <div className="mt-4 pt-4 border-t border-slate-700">
              <Pagination
                currentPage={page}
                totalPages={Math.ceil(total / itemsPerPage)}
                totalItems={total}
                itemsPerPage={itemsPerPage}
                onPageChange={(newPage) => {
                  setPage(newPage)
                }}
                onItemsPerPageChange={(newItemsPerPage) => {
                  setItemsPerPage(newItemsPerPage)
                  setPage(1)
                }}
                showItemsPerPage={true}
                showInfo={true}
                itemsPerPageOptions={[10, 20, 50, 100]}
              />
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}

export default NotificationsPage

