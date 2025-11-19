import { Card, CardContent, CardHeader, CardTitle, Button, Input } from '@components'

import type { CommunityEvent } from '@services/api'

type EventFormProps = {
  editingEvent: CommunityEvent | null
  formData: {
    title: string
    detail: string
    prizeCoins: string
    eventDate: string
    isActive: boolean
  }
  onFormDataChange: (data: Partial<EventFormProps['formData']>) => void
  onSubmit: (e: React.FormEvent) => void
  onCancel: () => void
}

function EventForm({ editingEvent, formData, onFormDataChange, onSubmit, onCancel }: EventFormProps) {
  return (
    <Card variant="elevated">
      <CardHeader>
        <CardTitle>{editingEvent ? 'Edit Event' : 'Create Event'}</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={onSubmit} className="space-y-4">
          <Input
            label="Title"
            value={formData.title}
            onChange={(e) => onFormDataChange({ title: e.target.value })}
            required
            placeholder="e.g., Creator Spotlight"
          />
          <div>
            <label className="text-sm font-medium text-slate-300 mb-2 block">Detail</label>
            <textarea
              className="w-full h-24 rounded-lg border border-slate-700 bg-slate-900 px-4 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/50"
              value={formData.detail}
              onChange={(e) => onFormDataChange({ detail: e.target.value })}
              required
              placeholder="e.g., Live Q&A with QuantumVex · Friday 20:00 UTC"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Input
              label="Prize Coins (optional)"
              type="number"
              value={formData.prizeCoins}
              onChange={(e) => onFormDataChange({ prizeCoins: e.target.value })}
              placeholder="5000"
            />
            <div>
              <label className="text-sm font-medium text-slate-300 mb-2 block">Event Date (optional)</label>
              <input
                type="datetime-local"
                className="w-full h-10 rounded-lg border border-slate-700 bg-slate-900 px-4 text-sm text-slate-100 focus:border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/50"
                value={formData.eventDate}
                onChange={(e) => onFormDataChange({ eventDate: e.target.value })}
              />
            </div>
          </div>
          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="isActive"
              checked={formData.isActive}
              onChange={(e) => onFormDataChange({ isActive: e.target.checked })}
              className="h-4 w-4 rounded border-slate-700 bg-slate-900 text-cyan-500 focus:ring-2 focus:ring-cyan-500/50"
            />
            <label htmlFor="isActive" className="text-sm text-slate-300">
              Active (visible on community page)
            </label>
          </div>
          <div className="flex gap-2">
            <Button type="submit" variant="primary">
              {editingEvent ? 'Update' : 'Create'}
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

export default EventForm

