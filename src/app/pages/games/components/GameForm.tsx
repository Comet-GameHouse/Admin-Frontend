import { Card, CardContent, CardHeader, CardTitle, Button, Input } from '@components'

import type { Game } from '@services/api'

type GameFormProps = {
  editingGame: Game | null
  formData: {
    slug: string
    title: string
    tagline: string
    overview: string
    mode: string
    icon: string
    gradient: string
    status: Game['status']
    loadout: string
    objectives: string
    tips: string
    minPlayers: string
    maxPlayers: string
    thumbnailUrl: string
    componentUrl: string
    gameServerUrl: string
    isActive: boolean
  }
  onFormDataChange: (data: Partial<GameFormProps['formData']>) => void
  onSubmit: (e: React.FormEvent) => void
  onCancel: () => void
}

function GameForm({ editingGame, formData, onFormDataChange, onSubmit, onCancel }: GameFormProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{editingGame ? 'Edit Game' : 'Add New Game'}</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={onSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <Input
              label="Slug *"
              value={formData.slug}
              onChange={(e) => onFormDataChange({ slug: e.target.value })}
              placeholder="animal-chess"
              required
              disabled={!!editingGame}
            />
            <Input
              label="Title *"
              value={formData.title}
              onChange={(e) => onFormDataChange({ title: e.target.value })}
              placeholder="Animal Chess"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Input
              label="Tagline"
              value={formData.tagline}
              onChange={(e) => onFormDataChange({ tagline: e.target.value })}
              placeholder="Strategic animal battles on the board."
            />
            <Input
              label="Mode *"
              value={formData.mode}
              onChange={(e) => onFormDataChange({ mode: e.target.value })}
              placeholder="2-player Strategy"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Overview</label>
            <textarea
              value={formData.overview}
              onChange={(e) => onFormDataChange({ overview: e.target.value })}
              placeholder="A strategic board game where players control animal pieces..."
              className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-2 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400/50 focus:outline-none focus:ring-1 focus:ring-cyan-400/50"
              rows={3}
            />
          </div>

          <div className="grid grid-cols-3 gap-4">
            <Input
              label="Icon"
              value={formData.icon}
              onChange={(e) => onFormDataChange({ icon: e.target.value })}
              placeholder="gamepad"
            />
            <Input
              label="Gradient"
              value={formData.gradient}
              onChange={(e) => onFormDataChange({ gradient: e.target.value })}
              placeholder="from-amber-500/20 to-orange-500/20 border-amber-400/30"
            />
            <div>
              <label className="text-sm font-medium text-slate-300 mb-2 block">Status</label>
              <select
                value={formData.status}
                onChange={(e) => onFormDataChange({ status: e.target.value as Game['status'] })}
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
                onChange={(e) => onFormDataChange({ loadout: e.target.value })}
                placeholder="Elephant • Strong defense&#10;Lion • Powerful attacker"
                className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-2 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400/50 focus:outline-none focus:ring-1 focus:ring-cyan-400/50"
                rows={3}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Objectives (one per line)</label>
              <textarea
                value={formData.objectives}
                onChange={(e) => onFormDataChange({ objectives: e.target.value })}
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
              onChange={(e) => onFormDataChange({ tips: e.target.value })}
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
              onChange={(e) => onFormDataChange({ minPlayers: e.target.value })}
              min="1"
            />
            <Input
              label="Max Players"
              type="number"
              value={formData.maxPlayers}
              onChange={(e) => onFormDataChange({ maxPlayers: e.target.value })}
              min="1"
            />
            <Input
              label="Thumbnail URL"
              value={formData.thumbnailUrl}
              onChange={(e) => onFormDataChange({ thumbnailUrl: e.target.value })}
              placeholder="/uploads/games/thumbnail.jpg"
            />
            <Input
              label="Component URL"
              value={formData.componentUrl}
              onChange={(e) => onFormDataChange({ componentUrl: e.target.value })}
              placeholder="Optional"
            />
          </div>

          <Input
            label="Game Server URL"
            value={formData.gameServerUrl}
            onChange={(e) => onFormDataChange({ gameServerUrl: e.target.value })}
            placeholder="http://localhost:3001"
          />

          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="isActive"
              checked={formData.isActive}
              onChange={(e) => onFormDataChange({ isActive: e.target.checked })}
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
            <Button type="button" variant="outline" onClick={onCancel}>
              Cancel
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}

export default GameForm

