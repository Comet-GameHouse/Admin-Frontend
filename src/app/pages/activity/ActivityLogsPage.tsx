import { Card, CardContent, CardHeader, CardTitle, Input, Loading, Pagination } from '@components'

import { useActivity } from '@providers'

function ActivityLogsPage() {
  const { logs, loading, total, currentPage, itemsPerPage, userIdFilter, setCurrentPage, setItemsPerPage, setUserIdFilter } = useActivity()

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-100">Activity Logs</h1>
        <p className="text-sm text-slate-400 mt-1">View user sign-ins, actions, and system events</p>
      </div>

      <Card variant="elevated">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Activity Logs</CardTitle>
            <Input
              placeholder="Filter by User ID..."
              value={userIdFilter}
              onChange={(e) => {
                setUserIdFilter(e.target.value)
                setCurrentPage(1)
              }}
              leftIcon="magnifying-glass"
              className="w-64"
            />
          </div>
        </CardHeader>
        <CardContent>
          {loading ? (
            <Loading message="Loading logs..." />
          ) : logs.length === 0 ? (
            <div className="text-slate-400 py-8 text-center">No activity logs found</div>
          ) : (
            <>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-slate-700">
                      <th className="text-left py-3 px-4 text-sm font-medium text-slate-300">Time</th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-slate-300">User</th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-slate-300">Action</th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-slate-300">Details</th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-slate-300">IP Address</th>
                    </tr>
                  </thead>
                  <tbody>
                    {logs.map((log) => (
                      <tr key={log.id} className="border-b border-slate-800 hover:bg-slate-800/50">
                        <td className="py-3 px-4 text-sm text-slate-400">{new Date(log.createdAt).toLocaleString()}</td>
                        <td className="py-3 px-4">
                          <div className="text-sm text-slate-200">{log.userEmail || log.userId}</div>
                        </td>
                        <td className="py-3 px-4 text-sm text-slate-300">{log.action}</td>
                        <td className="py-3 px-4 text-sm text-slate-400">{log.details || '-'}</td>
                        <td className="py-3 px-4 text-sm text-slate-500">{log.ipAddress || '-'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="mt-4 pt-4 border-t border-slate-700">
                <Pagination
                  currentPage={currentPage}
                  totalPages={Math.ceil(total / itemsPerPage)}
                  totalItems={total}
                  itemsPerPage={itemsPerPage}
                  onPageChange={setCurrentPage}
                  onItemsPerPageChange={(newItemsPerPage) => {
                    setItemsPerPage(newItemsPerPage)
                    setCurrentPage(1)
                  }}
                  showItemsPerPage={true}
                  showInfo={true}
                  itemsPerPageOptions={[20, 50, 100, 200]}
                />
              </div>
            </>
          )}
        </CardContent>
      </Card>
    </div>
  )
}

export default ActivityLogsPage
