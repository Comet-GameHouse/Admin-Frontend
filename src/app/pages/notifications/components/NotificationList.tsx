import { Card, CardContent, CardHeader, CardTitle, Button, Loading, Pagination } from '@components'

import type { Notification } from '@services/api'

type NotificationListProps = {
  notifications: Notification[]
  loading: boolean
  total: number
  currentPage: number
  itemsPerPage: number
  onSend: (id: string) => void
  onPageChange: (page: number) => void
  onItemsPerPageChange: (itemsPerPage: number) => void
}

function NotificationList({
  notifications,
  loading,
  total,
  currentPage,
  itemsPerPage,
  onSend,
  onPageChange,
  onItemsPerPageChange,
}: NotificationListProps) {
  return (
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
                    <Button variant="success" size="sm" onClick={() => onSend(notification.id)} className="ml-4">
                      Send
                    </Button>
                  )}
                </div>
              </Card>
            ))}
          </div>
        )}

        {notifications.length > 0 && (
          <div className="mt-4 pt-4 border-t border-slate-700">
            <Pagination
              currentPage={currentPage}
              totalPages={Math.ceil(total / itemsPerPage)}
              totalItems={total}
              itemsPerPage={itemsPerPage}
              onPageChange={onPageChange}
              onItemsPerPageChange={(newItemsPerPage) => {
                onItemsPerPageChange(newItemsPerPage)
                onPageChange(1)
              }}
              showItemsPerPage={true}
              showInfo={true}
              itemsPerPageOptions={[10, 20, 50, 100]}
            />
          </div>
        )}
      </CardContent>
    </Card>
  )
}

export default NotificationList

