import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'

import { Button, Card, CardContent, CardHeader, CardTitle } from '@components'
import type { CommunityEvent } from '@services/api'

type EventListProps = {
  events: CommunityEvent[]
  loading: boolean
  onEdit: (event: CommunityEvent) => void
  onDelete: (id: string) => void
}

function EventList({ events, loading, onEdit, onDelete }: EventListProps) {
  return (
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
                        <span className="text-xs text-slate-400">{new Date(event.eventDate).toLocaleString()}</span>
                      )}
                    </div>
                    <h3 className="text-sm font-semibold text-slate-200 mb-1">{event.title}</h3>
                    <p className="text-sm text-slate-300">{event.detail}</p>
                    <p className="text-xs text-slate-500 mt-2">Created: {new Date(event.createdAt).toLocaleString()}</p>
                  </div>
                  <div className="flex gap-2 ml-4">
                    <Button variant="outline" size="sm" onClick={() => onEdit(event)}>
                      Edit
                    </Button>
                    <Button variant="danger" size="sm" onClick={() => onDelete(event.id)}>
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
  )
}

export default EventList

