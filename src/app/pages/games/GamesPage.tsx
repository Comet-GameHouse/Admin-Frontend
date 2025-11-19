import { useEffect, useState } from 'react'
import { Card, CardHeader, CardTitle, CardContent, Button, Input, Loading, Pagination } from '@components'
import { adminService, type Game } from '@services/api/adminService'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'

function GamesPage() {
  const [games, setGames] = useState<Game[]>([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [editingGame, setEditingGame] = useState<Game | null>(null)
  const [currentPage, setCurrentPage] = useState(1)
  const [itemsPerPage, setItemsPerPage] = useState(20)
  const [totalItems, setTotalItems] = useState(0)
  const [search, setSearch] = useState('')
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

  useEffect(() => {
    fetchGames()
  }, [currentPage, itemsPerPage, search])

  const fetchGames = async () => {
    setLoading(true)
    try {
      const response = await adminService.getGames({
        page: currentPage,
        limit: itemsPerPage,
        search: search || undefined,
      })
      if (response.success && response.data) {
        setGames(response.data.games)
        setTotalItems(response.data.total)
      }
    } catch (error) {
      console.error('Failed to fetch games:', error)
    } finally {
      setLoading(false)
    }
  }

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
        await adminService.updateGame(editingGame.id, data)
      } else {
        await adminService.createGame(data)
      }

      setShowForm(false)
      setEditingGame(null)
      resetForm()
      fetchGames()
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
      await adminService.deleteGame(id)
      fetchGames()
    } catch (error) {
      console.error('Failed to delete game:', error)
      alert('Failed to delete game')
    }
  }

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(e.target.value)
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
        <Card>
          <CardHeader>
            <CardTitle>{editingGame ? 'Edit Game' : 'Add New Game'}</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <Input
                  label="Slug *"
                  value={formData.slug}
                  onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                  placeholder="animal-chess"
                  required
                  disabled={!!editingGame}
                />
                <Input
                  label="Title *"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="Animal Chess"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <Input
                  label="Tagline"
                  value={formData.tagline}
                  onChange={(e) => setFormData({ ...formData, tagline: e.target.value })}
                  placeholder="Strategic animal battles on the board."
                />
                <Input
                  label="Mode *"
                  value={formData.mode}
                  onChange={(e) => setFormData({ ...formData, mode: e.target.value })}
                  placeholder="2-player Strategy"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Overview</label>
                <textarea
                  value={formData.overview}
                  onChange={(e) => setFormData({ ...formData, overview: e.target.value })}
                  placeholder="A strategic board game where players control animal pieces..."
                  className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-2 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400/50 focus:outline-none focus:ring-1 focus:ring-cyan-400/50"
                  rows={3}
                />
              </div>

              <div className="grid grid-cols-3 gap-4">
                <Input
                  label="Icon"
                  value={formData.icon}
                  onChange={(e) => setFormData({ ...formData, icon: e.target.value })}
                  placeholder="gamepad"
                />
                <Input
                  label="Gradient"
                  value={formData.gradient}
                  onChange={(e) => setFormData({ ...formData, gradient: e.target.value })}
                  placeholder="from-amber-500/20 to-orange-500/20 border-amber-400/30"
                />
                <div>
                  <label className="text-sm font-medium text-slate-300 mb-2 block">Status</label>
                  <select
                    value={formData.status}
                    onChange={(e) => setFormData({ ...formData, status: e.target.value as Game['status'] })}
                    className="w-full h-10 rounded-lg border border-slate-700 bg-slate-900 px-4 text-sm text-slate-100 focus:border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/50"
                  >
                    <option value="New">New</option>
                    <option value="Hot">Hot</option>
                    <option value="Featured">Featured</option>
                    <option value="Active">Active</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Loadout (one per line)</label>
                  <textarea
                    value={formData.loadout}
                    onChange={(e) => setFormData({ ...formData, loadout: e.target.value })}
                    placeholder="Elephant • Strong defense&#10;Lion • Powerful attacker"
                    className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-2 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400/50 focus:outline-none focus:ring-1 focus:ring-cyan-400/50"
                    rows={3}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Objectives (one per line)</label>
                  <textarea
                    value={formData.objectives}
                    onChange={(e) => setFormData({ ...formData, objectives: e.target.value })}
                    placeholder="Capture the opponent's king&#10;Control key positions"
                    className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-2 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400/50 focus:outline-none focus:ring-1 focus:ring-cyan-400/50"
                    rows={3}
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Tips (one per line)</label>
                <textarea
                  value={formData.tips}
                  onChange={(e) => setFormData({ ...formData, tips: e.target.value })}
                  placeholder="Protect your king at all costs&#10;Use animal abilities strategically"
                  className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-2 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400/50 focus:outline-none focus:ring-1 focus:ring-cyan-400/50"
                  rows={3}
                />
              </div>

              <div className="grid grid-cols-4 gap-4">
                <Input
                  label="Min Players"
                  type="number"
                  value={formData.minPlayers}
                  onChange={(e) => setFormData({ ...formData, minPlayers: e.target.value })}
                  min="1"
                />
                <Input
                  label="Max Players"
                  type="number"
                  value={formData.maxPlayers}
                  onChange={(e) => setFormData({ ...formData, maxPlayers: e.target.value })}
                  min="1"
                />
                <Input
                  label="Thumbnail URL"
                  value={formData.thumbnailUrl}
                  onChange={(e) => setFormData({ ...formData, thumbnailUrl: e.target.value })}
                  placeholder="/uploads/games/thumbnail.jpg"
                />
                <Input
                  label="Component URL"
                  value={formData.componentUrl}
                  onChange={(e) => setFormData({ ...formData, componentUrl: e.target.value })}
                  placeholder="Optional"
                />
                <Input
                  label="Game Server URL"
                  value={formData.gameServerUrl}
                  onChange={(e) => setFormData({ ...formData, gameServerUrl: e.target.value })}
                  placeholder="http://localhost:3001"
                />
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="isActive"
                  checked={formData.isActive}
                  onChange={(e) => setFormData({ ...formData, isActive: e.target.checked })}
                  className="h-4 w-4 rounded border-white/10 bg-white/5 text-cyan-400 focus:ring-cyan-400/50"
                />
                <label htmlFor="isActive" className="text-sm text-slate-300">
                  Active
                </label>
              </div>

              <div className="flex gap-3">
                <Button type="submit" variant="primary">
                  {editingGame ? 'Update Game' : 'Create Game'}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    setShowForm(false)
                    setEditingGame(null)
                    resetForm()
                  }}
                >
                  Cancel
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Games List</CardTitle>
            <Input
              placeholder="Search games..."
              value={search}
              onChange={handleSearch}
              className="w-64"
              leftIcon="search"
            />
          </div>
        </CardHeader>
        <CardContent>
          {loading ? (
            <Loading message="Loading games..." />
          ) : games.length === 0 ? (
            <p className="text-center text-slate-400 py-8">No games found</p>
          ) : (
            <>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-white/10">
                      <th className="px-4 py-3 text-left text-sm font-semibold text-slate-300">Title</th>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-slate-300">Slug</th>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-slate-300">Mode</th>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-slate-300">Status</th>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-slate-300">Players</th>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-slate-300">Active</th>
                      <th className="px-4 py-3 text-right text-sm font-semibold text-slate-300">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {games.map((game) => (
                      <tr key={game.id} className="border-b border-white/5 hover:bg-white/5">
                        <td className="px-4 py-3 text-sm text-white">{game.title}</td>
                        <td className="px-4 py-3 text-sm text-slate-400">{game.slug}</td>
                        <td className="px-4 py-3 text-sm text-slate-400">{game.mode}</td>
                        <td className="px-4 py-3">
                          <span className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-2 py-1 text-xs font-semibold text-cyan-200">
                            {game.status}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-sm text-slate-400">{game.players}</td>
                        <td className="px-4 py-3">
                          {game.isActive ? (
                            <span className="text-green-400">
                              <FontAwesomeIcon icon="check-circle" />
                            </span>
                          ) : (
                            <span className="text-red-400">
                              <FontAwesomeIcon icon="times-circle" />
                            </span>
                          )}
                        </td>
                        <td className="px-4 py-3 text-right">
                          <div className="flex items-center justify-end gap-2">
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleEdit(game)}
                              leftIcon="edit"
                            >
                              Edit
                            </Button>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleDelete(game.id)}
                              leftIcon="trash"
                            >
                              Delete
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {totalItems > 0 && (
                <div className="mt-4">
                  <Pagination
                    currentPage={currentPage}
                    totalItems={totalItems}
                    itemsPerPage={itemsPerPage}
                    onPageChange={setCurrentPage}
                    onItemsPerPageChange={setItemsPerPage}
                  />
                </div>
              )}
            </>
          )}
        </CardContent>
      </Card>
    </div>
  )
}

export default GamesPage

