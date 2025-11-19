import { Card } from '@components'

import { useSupport } from '@providers'

import { SupportRequestList } from './components'

function SupportRequestsPage() {
  const { requests, loading, total, currentPage, itemsPerPage, filter, updateStatus, setCurrentPage, setItemsPerPage, setFilter } = useSupport()

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-100">Support Requests</h1>
        <p className="text-sm text-slate-400 mt-1">Manage bug reports and feedback</p>
      </div>

      <SupportRequestList
        requests={requests}
        loading={loading}
        total={total}
        currentPage={currentPage}
        itemsPerPage={itemsPerPage}
        filter={filter}
        onUpdateStatus={updateStatus}
        onFilterChange={setFilter}
        onPageChange={setCurrentPage}
        onItemsPerPageChange={(newItemsPerPage) => {
          setItemsPerPage(newItemsPerPage)
          setCurrentPage(1)
        }}
      />
    </div>
  )
}

export default SupportRequestsPage
