import { Card, CardContent, CardHeader, CardTitle, Button, Input } from '@components'

type NotificationFormProps = {
  formData: {
    title: string
    message: string
    type: string
    targetAudience: string
  }
  onFormDataChange: (data: Partial<NotificationFormProps['formData']>) => void
  onSubmit: (e: React.FormEvent) => void
  onCancel: () => void
}

function NotificationForm({ formData, onFormDataChange, onSubmit, onCancel }: NotificationFormProps) {
  return (
    <Card variant="elevated">
      <CardHeader>
        <CardTitle>Create Notification</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={onSubmit} className="space-y-4">
          <Input
            label="Title"
            value={formData.title}
            onChange={(e) => onFormDataChange({ title: e.target.value })}
            required
          />
          <div>
            <label className="text-sm font-medium text-slate-300 mb-2 block">Message</label>
            <textarea
              className="w-full h-32 rounded-lg border border-slate-700 bg-slate-900 px-4 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/50"
              value={formData.message}
              onChange={(e) => onFormDataChange({ message: e.target.value })}
              required
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-slate-300 mb-2 block">Type</label>
              <select
                className="w-full h-10 rounded-lg border border-slate-700 bg-slate-900 px-4 text-sm text-slate-100 focus:border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/50"
                value={formData.type}
                onChange={(e) => onFormDataChange({ type: e.target.value })}
              >
                <option value="info">Info</option>
                <option value="success">Success</option>
                <option value="warning">Warning</option>
                <option value="error">Error</option>
              </select>
            </div>
            <div>
              <label className="text-sm font-medium text-slate-300 mb-2 block">Target Audience</label>
              <select
                className="w-full h-10 rounded-lg border border-slate-700 bg-slate-900 px-4 text-sm text-slate-100 focus:border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/50"
                value={formData.targetAudience}
                onChange={(e) => onFormDataChange({ targetAudience: e.target.value })}
              >
                <option value="all">All Users</option>
                <option value="verified">Verified Only</option>
                <option value="unverified">Unverified Only</option>
              </select>
            </div>
          </div>
          <Button type="submit" variant="primary">
            Create
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}

export default NotificationForm

