import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'

import { useAuth } from '@hooks'
import { userService, type User } from '@services/api'

import UserContext, { type UserContextValue } from './UserContext'

type UserProviderProps = {
  children: ReactNode
}

function UserProvider({ children }: UserProviderProps) {
  const { isAuthenticated } = useAuth()
  const [users, setUsers] = useState<User[]>([])
  const [loading, setLoading] = useState(true)
  const [total, setTotal] = useState(0)
  const [currentPage, setCurrentPage] = useState(1)
  const [itemsPerPage, setItemsPerPage] = useState(20)
  const [search, setSearch] = useState('')

  const fetchUsers = useCallback(async () => {
    if (!isAuthenticated) {
      setLoading(false)
      return
    }

    setLoading(true)
    try {
      const response = await userService.getUsers({ page: currentPage, limit: itemsPerPage, search: search || undefined })
      if (response.success && response.data) {
        setUsers(response.data.users)
        setTotal(response.data.total)
      }
    } catch (error) {
      console.error('Failed to fetch users:', error)
    } finally {
      setLoading(false)
    }
  }, [isAuthenticated, currentPage, itemsPerPage, search])

  useEffect(() => {
    if (isAuthenticated) {
      void fetchUsers()
    } else {
      setUsers([])
      setTotal(0)
      setLoading(false)
    }
  }, [isAuthenticated, fetchUsers])

  const value = useMemo<UserContextValue>(
    () => ({
      users,
      loading,
      total,
      currentPage,
      itemsPerPage,
      search,
      fetchUsers,
      setCurrentPage,
      setItemsPerPage,
      setSearch,
    }),
    [users, loading, total, currentPage, itemsPerPage, search, fetchUsers],
  )

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>
}

export default UserProvider

