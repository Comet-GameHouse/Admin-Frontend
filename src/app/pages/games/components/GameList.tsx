import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'

import { Button, Card, CardContent, CardHeader, CardTitle, Input, Loading, Pagination } from '@components'
import type { Game } from '@services/api'

type GameListProps = {
  games: Game[]
  loading: boolean
  total: number
  currentPage: number
  itemsPerPage: number
  search: string
  onSearchChange: (search: string) => void
  onEdit: (game: Game) => void
  onDelete: (id: string) => void
  onPageChange: (page: number) => void
  onItemsPerPageChange: (itemsPerPage: number) => void
}

function GameList({
  games,
  loading,
  total,
  currentPage,
  itemsPerPage,
  search,
  onSearchChange,
  onEdit,
  onDelete,
  onPageChange,
  onItemsPerPageChange,
}: GameListProps) {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Games List</CardTitle>
          <Input
            placeholder="Search games..."
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-64"
            leftIcon="magnifying-glass"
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
                            <FontAwesomeIcon icon="circle-check" />
                          </span>
                        ) : (
                          <span className="text-red-400">
                            <FontAwesomeIcon icon="circle-xmark" />
                          </span>
                        )}
                      </td>
                      <td className="px-4 py-3 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <Button variant="outline" size="sm" onClick={() => onEdit(game)} leftIcon="edit">
                            Edit
                          </Button>
                          <Button variant="outline" size="sm" onClick={() => onDelete(game.id)} leftIcon="trash">
                            Delete
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {total > 0 && (
              <div className="mt-4">
                <Pagination
                  currentPage={currentPage}
                  totalPages={Math.ceil(total / itemsPerPage)}
                  totalItems={total}
                  itemsPerPage={itemsPerPage}
                  onPageChange={onPageChange}
                  onItemsPerPageChange={onItemsPerPageChange}
                />
              </div>
            )}
          </>
        )}
      </CardContent>
    </Card>
  )
}

export default GameList

