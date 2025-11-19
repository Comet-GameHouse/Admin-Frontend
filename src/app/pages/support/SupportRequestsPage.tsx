import { useEffect, useState } from 'react'
import { Card, CardHeader, CardTitle, CardContent, Button, Pagination, Loading } from '@components'
import { adminService, type SupportRequest } from '@services/api/adminService'

function SupportRequestsPage() {
  const [requests, setRequests] = useState<SupportRequest[]>([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState<{ status?: string; type?: string }>({})
  const [page, setPage] = useState(1)
  const [itemsPerPage, setItemsPerPage] = useState(20)
  const [total, setTotal] = useState(0)

  useEffect(() => {
    fetchRequests()
  }, [filter, page, itemsPerPage])

  const fetchRequests = async () => {
    setLoading(true)
    try {
      const response = await adminService.getSupportRequests({ ...filter, page, limit: itemsPerPage })
      if (response.success && response.data) {
        setRequests(response.data.requests)
        setTotal(response.data.total || response.data.requests.length)
      }
    } catch (error) {
      console.error('Failed to fetch support requests:', error)
    } finally {
      setLoading(false)
    }
  }

  const updateStatus = async (id: string, status: string) => {
    try {
      await adminService.updateSupportRequest(id, status)
      await fetchRequests()
    } catch (error) {
      console.error('Failed to update request:', error)
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-100">Support Requests</h1>
        <p className="text-sm text-slate-400 mt-1">Manage bug reports and feedback</p>
      </div>

      <Card variant="elevated">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Requests</CardTitle>
            <div className="flex gap-2">
              <Button
                variant={filter.status === 'open' ? 'primary' : 'outline'}
                size="sm"
                onClick={() => setFilter({ ...filter, status: filter.status === 'open' ? undefined : 'open' })}
              >
                Open
              </Button>
              <Button
                variant={filter.type === 'bug' ? 'primary' : 'outline'}
                size="sm"
                onClick={() => setFilter({ ...filter, type: filter.type === 'bug' ? undefined : 'bug' })}
              >
                Bugs
              </Button>
              <Button
                variant={filter.type === 'feedback' ? 'primary' : 'outline'}
                size="sm"
                onClick={() => setFilter({ ...filter, type: filter.type === 'feedback' ? undefined : 'feedback' })}
              >
                Feedback
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {loading ? (
            <Loading message="Loading requests..." />
          ) : requests.length === 0 ? (
            <div className="text-slate-400 py-8 text-center">No requests found</div>
          ) : (
            <div className="space-y-4">
              {requests.map((request) => (
                <Card key={request.id} variant="outline" className="p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <span
                          className={`text-xs px-2 py-1 rounded-full ${
                            request.type === 'bug' ? 'bg-rose-500/20 text-rose-400' : 'bg-blue-500/20 text-blue-400'
                          }`}
                        >
                          {request.type}
                        </span>
                        <span
                          className={`text-xs px-2 py-1 rounded-full ${
                            request.status === 'open'
                              ? 'bg-emerald-500/20 text-emerald-400'
                              : request.status === 'resolved'
                                ? 'bg-slate-500/20 text-slate-400'
                                : 'bg-amber-500/20 text-amber-400'
                          }`}
                        >
                          {request.status}
                        </span>
                        <span className="text-xs text-slate-400">{request.email}</span>
                        <span className="text-xs text-slate-500">{new Date(request.createdAt).toLocaleString()}</span>
                      </div>
                      <div className="text-sm text-slate-300 space-y-1">
                        {request.content && Object.keys(request.content).length > 0 ? (
                          Object.entries(request.content).map(([key, value]) => (
                            <div key={key}>
                              <span className="text-slate-400 capitalize">{key}:</span> {value}
                            </div>
                          ))
                        ) : (
                          <div className="text-slate-500 italic">No additional details</div>
                        )}
                      </div>
                    </div>
                    <div className="flex gap-2 ml-4">
                      {request.status === 'open' && (
                        <>
                          <Button variant="success" size="sm" onClick={() => updateStatus(request.id, 'in-progress')}>
                            In Progress
                          </Button>
                          <Button variant="secondary" size="sm" onClick={() => updateStatus(request.id, 'resolved')}>
                            Resolve
                          </Button>
                        </>
                      )}
                      {request.status === 'in-progress' && (
                        <Button variant="secondary" size="sm" onClick={() => updateStatus(request.id, 'resolved')}>
                          Resolve
                        </Button>
                      )}
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          )}

          {/* Pagination */}
          {requests.length > 0 && (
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

export default SupportRequestsPage

