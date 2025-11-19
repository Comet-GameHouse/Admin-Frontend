import { createContext } from 'react'

import type { Game } from '@services/api'

export type GameContextValue = {
  games: Game[]
  loading: boolean
  total: number
  currentPage: number
  itemsPerPage: number
  search: string
  fetchGames: () => Promise<void>
  createGame: (data: Partial<Game>) => Promise<void>
  updateGame: (id: string, data: Partial<Game>) => Promise<void>
  deleteGame: (id: string) => Promise<void>
  setCurrentPage: (page: number) => void
  setItemsPerPage: (itemsPerPage: number) => void
  setSearch: (search: string) => void
}

const GameContext = createContext<GameContextValue | undefined>(undefined)

export default GameContext

