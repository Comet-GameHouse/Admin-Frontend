import { useState } from 'react'

import { Button } from '@components'

import { useNotifications } from '@providers'

import { NotificationForm, NotificationList } from './components'

function NotificationsPage() {
  const { notifications, loading, total, currentPage, itemsPerPage, createNotification, sendNotification, setCurrentPage, setItemsPerPage } = useNotifications()
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({
    title: '',
    message: '',
    type: 'info',
    targetAudience: 'all',
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      await createNotification(formData)
      setShowForm(false)
      setFormData({ title: '', message: '', type: 'info', targetAudience: 'all' })
    } catch (error) {
      console.error('Failed to create notification:', error)
    }
  }

  const handleSend = async (id: string) => {
    try {
      await sendNotification(id)
    } catch (error) {
      console.error('Failed to send notification:', error)
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-100">Global Notifications</h1>
          <p className="text-sm text-slate-400 mt-1">Create and send notifications to users</p>
        </div>
        <Button variant="primary" onClick={() => setShowForm(!showForm)}>
          {showForm ? 'Cancel' : 'Create Notification'}
        </Button>
      </div>

      {showForm && (
        <NotificationForm
          formData={formData}
          onFormDataChange={(data) => setFormData({ ...formData, ...data })}
          onSubmit={handleSubmit}
          onCancel={() => {
            setShowForm(false)
            setFormData({ title: '', message: '', type: 'info', targetAudience: 'all' })
          }}
        />
      )}

      <NotificationList
        notifications={notifications}
        loading={loading}
        total={total}
        currentPage={currentPage}
        itemsPerPage={itemsPerPage}
        onSend={handleSend}
        onPageChange={setCurrentPage}
        onItemsPerPageChange={(newItemsPerPage) => {
          setItemsPerPage(newItemsPerPage)
          setCurrentPage(1)
        }}
      />
    </div>
  )
}

export default NotificationsPage
