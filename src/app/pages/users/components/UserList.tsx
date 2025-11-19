import { Link } from 'react-router-dom'

import { Button, Card, CardContent, CardHeader, CardTitle, Input, Loading, Pagination } from '@components'
import type { User } from '@services/api'

type UserListProps = {
  users: User[]
  loading: boolean
  total: number
  currentPage: number
  itemsPerPage: number
  search: string
  onSearchChange: (search: string) => void
  onPageChange: (page: number) => void
  onItemsPerPageChange: (itemsPerPage: number) => void
}

function UserList({ users, loading, total, currentPage, itemsPerPage, search, onSearchChange, onPageChange, onItemsPerPageChange }: UserListProps) {
  return (
    <Card variant="elevated">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>User List</CardTitle>
          <Input
            placeholder="Search users..."
            value={search}
            onChange={(e) => {
              onSearchChange(e.target.value)
              onPageChange(1)
            }}
            leftIcon="magnifying-glass"
            className="w-64"
          />
        </div>
      </CardHeader>
      <CardContent>
        {loading ? (
          <Loading message="Loading users..." />
        ) : users.length === 0 ? (
          <div className="text-slate-400 py-8 text-center">No users found</div>
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-slate-700">
                    <th className="text-left py-3 px-4 text-sm font-medium text-slate-300">User</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-slate-300">Email</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-slate-300">Role</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-slate-300">Status</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-slate-300">Joined</th>
                    <th className="text-right py-3 px-4 text-sm font-medium text-slate-300">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((user) => (
                    <tr key={user.id} className="border-b border-slate-800 hover:bg-slate-800/50">
                      <td className="py-3 px-4">
                        <div className="font-medium text-slate-200">{user.displayName}</div>
                        {user.username && <div className="text-xs text-slate-400">@{user.username}</div>}
                      </td>
                      <td className="py-3 px-4 text-slate-300">{user.email}</td>
                      <td className="py-3 px-4">
                        <span
                          className={`text-xs px-2 py-1 rounded-full ${
                            user.role === 'admin'
                              ? 'bg-purple-500/20 text-purple-400'
                              : user.role === 'moderator'
                                ? 'bg-blue-500/20 text-blue-400'
                                : 'bg-slate-500/20 text-slate-400'
                          }`}
                        >
                          {user.role}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        {user.isVerified ? (
                          <span className="text-xs px-2 py-1 rounded-full bg-emerald-500/20 text-emerald-400">Verified</span>
                        ) : (
                          <span className="text-xs px-2 py-1 rounded-full bg-amber-500/20 text-amber-400">Unverified</span>
                        )}
                      </td>
                      <td className="py-3 px-4 text-sm text-slate-400">{new Date(user.createdAt).toLocaleDateString()}</td>
                      <td className="py-3 px-4 text-right">
                        <Link to={`/users/${user.id}`}>
                          <Button variant="ghost" size="sm">
                            View
                          </Button>
                        </Link>
                      </td>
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
          </>
        )}
      </CardContent>
    </Card>
  )
}

export default UserList

