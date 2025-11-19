import { Card, CardContent, CardHeader, CardTitle, Button, Loading, Pagination } from '@components'

import type { SupportRequest } from '@services/api'

type SupportRequestListProps = {
  requests: SupportRequest[]
  loading: boolean
  total: number
  currentPage: number
  itemsPerPage: number
  filter: { status?: string; type?: string }
  onUpdateStatus: (id: string, status: string) => void
  onFilterChange: (filter: { status?: string; type?: string }) => void
  onPageChange: (page: number) => void
  onItemsPerPageChange: (itemsPerPage: number) => void
}

function SupportRequestList({
  requests,
  loading,
  total,
  currentPage,
  itemsPerPage,
  filter,
  onUpdateStatus,
  onFilterChange,
  onPageChange,
  onItemsPerPageChange,
}: SupportRequestListProps) {
  return (
    <Card variant="elevated">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Requests</CardTitle>
          <div className="flex gap-2">
            <Button
              variant={filter.status === 'open' ? 'primary' : 'outline'}
              size="sm"
              onClick={() => onFilterChange({ ...filter, status: filter.status === 'open' ? undefined : 'open' })}
            >
              Open
            </Button>
            <Button
              variant={filter.type === 'bug' ? 'primary' : 'outline'}
              size="sm"
              onClick={() => onFilterChange({ ...filter, type: filter.type === 'bug' ? undefined : 'bug' })}
            >
              Bugs
            </Button>
            <Button
              variant={filter.type === 'feedback' ? 'primary' : 'outline'}
              size="sm"
              onClick={() => onFilterChange({ ...filter, type: filter.type === 'feedback' ? undefined : 'feedback' })}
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
                        <Button variant="success" size="sm" onClick={() => onUpdateStatus(request.id, 'in-progress')}>
                          In Progress
                        </Button>
                        <Button variant="secondary" size="sm" onClick={() => onUpdateStatus(request.id, 'resolved')}>
                          Resolve
                        </Button>
                      </>
                    )}
                    {request.status === 'in-progress' && (
                      <Button variant="secondary" size="sm" onClick={() => onUpdateStatus(request.id, 'resolved')}>
                        Resolve
                      </Button>
                    )}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}

        {requests.length > 0 && (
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

export default SupportRequestList

