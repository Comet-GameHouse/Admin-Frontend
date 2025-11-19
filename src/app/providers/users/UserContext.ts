import { createContext } from 'react'

import type { User } from '@services/api'

export type UserContextValue = {
  users: User[]
  loading: boolean
  total: number
  currentPage: number
  itemsPerPage: number
  search: string
  fetchUsers: () => Promise<void>
  setCurrentPage: (page: number) => void
  setItemsPerPage: (itemsPerPage: number) => void
  setSearch: (search: string) => void
}

const UserContext = createContext<UserContextValue | undefined>(undefined)

export default UserContext

