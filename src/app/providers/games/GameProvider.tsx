import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'

import { useAuth } from '@hooks'
import { gameService, type Game } from '@services/api'

import GameContext, { type GameContextValue } from './GameContext'

type GameProviderProps = {
  children: ReactNode
}

function GameProvider({ children }: GameProviderProps) {
  const { isAuthenticated } = useAuth()
  const [games, setGames] = useState<Game[]>([])
  const [loading, setLoading] = useState(true)
  const [total, setTotal] = useState(0)
  const [currentPage, setCurrentPage] = useState(1)
  const [itemsPerPage, setItemsPerPage] = useState(20)
  const [search, setSearch] = useState('')

  const fetchGames = useCallback(async () => {
    if (!isAuthenticated) {
      setLoading(false)
      return
    }

    setLoading(true)
    try {
      const response = await gameService.getGames({
        page: currentPage,
        limit: itemsPerPage,
        search: search || undefined,
      })
      if (response.success && response.data) {
        setGames(response.data.games)
        setTotal(response.data.total)
      }
    } catch (error) {
      console.error('Failed to fetch games:', error)
    } finally {
      setLoading(false)
    }
  }, [isAuthenticated, currentPage, itemsPerPage, search])

  const createGame = useCallback(
    async (data: Partial<Game>) => {
      try {
        await gameService.createGame(data)
        await fetchGames()
      } catch (error) {
        console.error('Failed to create game:', error)
        throw error
      }
    },
    [fetchGames],
  )

  const updateGame = useCallback(
    async (id: string, data: Partial<Game>) => {
      try {
        await gameService.updateGame(id, data)
        await fetchGames()
      } catch (error) {
        console.error('Failed to update game:', error)
        throw error
      }
    },
    [fetchGames],
  )

  const deleteGame = useCallback(
    async (id: string) => {
      try {
        await gameService.deleteGame(id)
        await fetchGames()
      } catch (error) {
        console.error('Failed to delete game:', error)
        throw error
      }
    },
    [fetchGames],
  )

  useEffect(() => {
    if (isAuthenticated) {
      void fetchGames()
    } else {
      setGames([])
      setTotal(0)
      setLoading(false)
    }
  }, [isAuthenticated, fetchGames])

  const value = useMemo<GameContextValue>(
    () => ({
      games,
      loading,
      total,
      currentPage,
      itemsPerPage,
      search,
      fetchGames,
      createGame,
      updateGame,
      deleteGame,
      setCurrentPage,
      setItemsPerPage,
      setSearch,
    }),
    [games, loading, total, currentPage, itemsPerPage, search, fetchGames, createGame, updateGame, deleteGame],
  )

  return <GameContext.Provider value={value}>{children}</GameContext.Provider>
}

export default GameProvider

