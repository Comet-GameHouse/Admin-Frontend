import { useState } from 'react'

import { Button } from '@components'

import { useGames } from '@providers'
import type { Game } from '@services/api'

import { GameForm, GameList } from './components'

function GamesPage() {
  const { games, loading, total, currentPage, itemsPerPage, search, createGame, updateGame, deleteGame, setCurrentPage, setItemsPerPage, setSearch } = useGames()
  const [showForm, setShowForm] = useState(false)
  const [editingGame, setEditingGame] = useState<Game | null>(null)
  const [formData, setFormData] = useState({
    slug: '',
    title: '',
    tagline: '',
    overview: '',
    mode: '',
    icon: 'gamepad',
    gradient: 'from-cyan-500/20 to-purple-500/20 border-cyan-400/30',
    status: 'Active' as Game['status'],
    loadout: '',
    objectives: '',
    tips: '',
    minPlayers: '2',
    maxPlayers: '16',
    thumbnailUrl: '',
    componentUrl: '',
    gameServerUrl: '',
    isActive: true,
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      const data = {
        slug: formData.slug,
        title: formData.title,
        tagline: formData.tagline || undefined,
        overview: formData.overview || undefined,
        mode: formData.mode,
        icon: formData.icon,
        gradient: formData.gradient,
        status: formData.status,
        loadout: formData.loadout ? formData.loadout.split('\n').filter((line) => line.trim()) : [],
        objectives: formData.objectives ? formData.objectives.split('\n').filter((line) => line.trim()) : [],
        tips: formData.tips ? formData.tips.split('\n').filter((line) => line.trim()) : [],
        minPlayers: parseInt(formData.minPlayers) || 2,
        maxPlayers: parseInt(formData.maxPlayers) || 16,
        thumbnailUrl: formData.thumbnailUrl || undefined,
        componentUrl: formData.componentUrl || undefined,
        gameServerUrl: formData.gameServerUrl || undefined,
        isActive: formData.isActive,
      }

      if (editingGame) {
        await updateGame(editingGame.id, data)
      } else {
        await createGame(data)
      }

      setShowForm(false)
      setEditingGame(null)
      resetForm()
    } catch (error) {
      console.error('Failed to save game:', error)
      alert('Failed to save game. Please check the form data.')
    }
  }

  const resetForm = () => {
    setFormData({
      slug: '',
      title: '',
      tagline: '',
      overview: '',
      mode: '',
      icon: 'gamepad',
      gradient: 'from-cyan-500/20 to-purple-500/20 border-cyan-400/30',
      status: 'Active',
      loadout: '',
      objectives: '',
      tips: '',
      minPlayers: '2',
      maxPlayers: '16',
      thumbnailUrl: '',
      componentUrl: '',
      gameServerUrl: '',
      isActive: true,
    })
  }

  const handleEdit = (game: Game) => {
    setEditingGame(game)
    setFormData({
      slug: game.slug,
      title: game.title,
      tagline: game.tagline || '',
      overview: game.overview || '',
      mode: game.mode,
      icon: game.icon,
      gradient: game.gradient,
      status: game.status,
      loadout: game.loadout.join('\n'),
      objectives: game.objectives.join('\n'),
      tips: game.tips.join('\n'),
      minPlayers: game.minPlayers.toString(),
      maxPlayers: game.maxPlayers.toString(),
      thumbnailUrl: game.thumbnailUrl || '',
      componentUrl: game.componentUrl || '',
      gameServerUrl: game.gameServerUrl || '',
      isActive: game.isActive,
    })
    setShowForm(true)
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this game?')) return

    try {
      await deleteGame(id)
    } catch (error) {
      console.error('Failed to delete game:', error)
      alert('Failed to delete game')
    }
  }

  const handleSearchChange = (newSearch: string) => {
    setSearch(newSearch)
    setCurrentPage(1)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-white">Games Management</h1>
        <Button
          onClick={() => {
            resetForm()
            setEditingGame(null)
            setShowForm(true)
          }}
          leftIcon="plus"
        >
          Add Game
        </Button>
      </div>

      {showForm && (
        <GameForm
          editingGame={editingGame}
          formData={formData}
          onFormDataChange={(data) => setFormData({ ...formData, ...data })}
          onSubmit={handleSubmit}
          onCancel={() => {
            setShowForm(false)
            setEditingGame(null)
            resetForm()
          }}
        />
      )}

      <GameList
        games={games}
        loading={loading}
        total={total}
        currentPage={currentPage}
        itemsPerPage={itemsPerPage}
        search={search}
        onSearchChange={handleSearchChange}
        onEdit={handleEdit}
        onDelete={handleDelete}
        onPageChange={setCurrentPage}
        onItemsPerPageChange={(newItemsPerPage) => {
          setItemsPerPage(newItemsPerPage)
          setCurrentPage(1)
        }}
      />
    </div>
  )
}

export default GamesPage
