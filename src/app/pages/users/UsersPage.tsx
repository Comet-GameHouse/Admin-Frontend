import { useUsers } from '@providers'

import { UserList } from './components'

function UsersPage() {
  const { users, loading, total, currentPage, itemsPerPage, search, setCurrentPage, setItemsPerPage, setSearch } = useUsers()

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-100">Users</h1>
          <p className="text-sm text-slate-400 mt-1">Manage and monitor user accounts</p>
        </div>
      </div>

      <UserList
        users={users}
        loading={loading}
        total={total}
        currentPage={currentPage}
        itemsPerPage={itemsPerPage}
        search={search}
        onSearchChange={(newSearch) => {
          setSearch(newSearch)
          setCurrentPage(1)
        }}
        onPageChange={setCurrentPage}
        onItemsPerPageChange={(newItemsPerPage) => {
          setItemsPerPage(newItemsPerPage)
          setCurrentPage(1)
        }}
      />
    </div>
  )
}

export default UsersPage
