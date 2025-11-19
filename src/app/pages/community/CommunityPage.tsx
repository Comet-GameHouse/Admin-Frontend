import { useEffect, useState } from 'react'
import { Card, CardHeader, CardTitle, CardContent, Button, Input } from '@components'
import { adminService, type CommunityEvent } from '@services/api/adminService'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'

function CommunityPage() {
  const [events, setEvents] = useState<CommunityEvent[]>([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [editingEvent, setEditingEvent] = useState<CommunityEvent | null>(null)
  const [formData, setFormData] = useState({
    title: '',
    detail: '',
    prizeCoins: '',
    eventDate: '',
    isActive: true,
  })

  useEffect(() => {
    fetchEvents()
  }, [])

  const fetchEvents = async () => {
    setLoading(true)
    try {
      const response = await adminService.getCommunityEvents()
      if (response.success && response.data) {
        setEvents(response.data.events)
      }
    } catch (error) {
      console.error('Failed to fetch events:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      const data = {
        title: formData.title,
        detail: formData.detail,
        prizeCoins: formData.prizeCoins ? parseInt(formData.prizeCoins) : 0,
        eventDate: formData.eventDate || undefined,
        isActive: formData.isActive,
      }

      if (editingEvent) {
        await adminService.updateCommunityEvent(editingEvent.id, data)
      } else {
        await adminService.createCommunityEvent(data)
      }

      setShowForm(false)
      setEditingEvent(null)
      setFormData({ title: '', detail: '', prizeCoins: '', eventDate: '', isActive: true })
      fetchEvents()
    } catch (error) {
      console.error('Failed to save event:', error)
    }
  }

  const handleEdit = (event: CommunityEvent) => {
    setEditingEvent(event)
    setFormData({
      title: event.title,
      detail: event.detail,
      prizeCoins: event.prizeCoins.toString(),
      eventDate: event.eventDate ? new Date(event.eventDate).toISOString().slice(0, 16) : '',
      isActive: event.isActive,
    })
    setShowForm(true)
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this event?')) return

    try {
      await adminService.deleteCommunityEvent(id)
      fetchEvents()
    } catch (error) {
      console.error('Failed to delete event:', error)
    }
  }

  const handleCancel = () => {
    setShowForm(false)
    setEditingEvent(null)
    setFormData({ title: '', detail: '', prizeCoins: '', eventDate: '', isActive: true })
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-100">Community Events</h1>
          <p className="text-sm text-slate-400 mt-1">Manage community events and beats</p>
        </div>
        <Button variant="primary" onClick={() => setShowForm(!showForm)}>
          {showForm ? 'Cancel' : 'Create Event'}
        </Button>
      </div>

      {showForm && (
        <Card variant="elevated">
          <CardHeader>
            <CardTitle>{editingEvent ? 'Edit Event' : 'Create Event'}</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <Input
                label="Title"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                required
                placeholder="e.g., Creator Spotlight"
              />
              <div>
                <label className="text-sm font-medium text-slate-300 mb-2 block">Detail</label>
                <textarea
                  className="w-full h-24 rounded-lg border border-slate-700 bg-slate-900 px-4 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/50"
                  value={formData.detail}
                  onChange={(e) => setFormData({ ...formData, detail: e.target.value })}
                  required
                  placeholder="e.g., Live Q&A with QuantumVex · Friday 20:00 UTC"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <Input
                  label="Prize Coins (optional)"
                  type="number"
                  value={formData.prizeCoins}
                  onChange={(e) => setFormData({ ...formData, prizeCoins: e.target.value })}
                  placeholder="5000"
                />
                <div>
                  <label className="text-sm font-medium text-slate-300 mb-2 block">Event Date (optional)</label>
                  <input
                    type="datetime-local"
                    className="w-full h-10 rounded-lg border border-slate-700 bg-slate-900 px-4 text-sm text-slate-100 focus:border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/50"
                    value={formData.eventDate}
                    onChange={(e) => setFormData({ ...formData, eventDate: e.target.value })}
                  />
                </div>
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="isActive"
                  checked={formData.isActive}
                  onChange={(e) => setFormData({ ...formData, isActive: e.target.checked })}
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
                <Button type="button" variant="outline" onClick={handleCancel}>
                  Cancel
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      <Card variant="elevated">
        <CardHeader>
          <CardTitle>Events</CardTitle>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="text-slate-400 py-8 text-center">Loading events...</div>
          ) : events.length === 0 ? (
            <div className="text-slate-400 py-8 text-center">No events created</div>
          ) : (
            <div className="space-y-4">
              {events.map((event) => (
                <Card key={event.id} variant="outline" className="p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        {event.isActive ? (
                          <span className="text-xs px-2 py-1 rounded-full bg-emerald-500/20 text-emerald-400">Active</span>
                        ) : (
                          <span className="text-xs px-2 py-1 rounded-full bg-slate-500/20 text-slate-400">Inactive</span>
                        )}
                        {event.prizeCoins > 0 && (
                          <span className="text-xs px-2 py-1 rounded-full bg-cyan-500/20 text-cyan-400">
                            <FontAwesomeIcon icon="coins" className="mr-1" />
                            {event.prizeCoins.toLocaleString()} coins
                          </span>
                        )}
                        {event.eventDate && (
                          <span className="text-xs text-slate-400">
                            {new Date(event.eventDate).toLocaleString()}
                          </span>
                        )}
                      </div>
                      <h3 className="text-sm font-semibold text-slate-200 mb-1">{event.title}</h3>
                      <p className="text-sm text-slate-300">{event.detail}</p>
                      <p className="text-xs text-slate-500 mt-2">
                        Created: {new Date(event.createdAt).toLocaleString()}
                      </p>
                    </div>
                    <div className="flex gap-2 ml-4">
                      <Button variant="outline" size="sm" onClick={() => handleEdit(event)}>
                        Edit
                      </Button>
                      <Button variant="danger" size="sm" onClick={() => handleDelete(event.id)}>
                        Delete
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}

export default CommunityPage

