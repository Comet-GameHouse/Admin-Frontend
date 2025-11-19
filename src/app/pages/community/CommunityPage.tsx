import { useState } from 'react'

import { Button } from '@components'

import { useCommunity } from '@providers'
import type { CommunityEvent } from '@services/api'

import { EventForm, EventList } from './components'

function CommunityPage() {
  const { events, loading, createEvent, updateEvent, deleteEvent } = useCommunity()
  const [showForm, setShowForm] = useState(false)
  const [editingEvent, setEditingEvent] = useState<CommunityEvent | null>(null)
  const [formData, setFormData] = useState({
    title: '',
    detail: '',
    prizeCoins: '',
    eventDate: '',
    isActive: true,
  })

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
        await updateEvent(editingEvent.id, data)
      } else {
        await createEvent(data)
      }

      setShowForm(false)
      setEditingEvent(null)
      setFormData({ title: '', detail: '', prizeCoins: '', eventDate: '', isActive: true })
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
      await deleteEvent(id)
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
        <EventForm
          editingEvent={editingEvent}
          formData={formData}
          onFormDataChange={(data) => setFormData({ ...formData, ...data })}
          onSubmit={handleSubmit}
          onCancel={handleCancel}
        />
      )}

      <EventList events={events} loading={loading} onEdit={handleEdit} onDelete={handleDelete} />
    </div>
  )
}

export default CommunityPage
