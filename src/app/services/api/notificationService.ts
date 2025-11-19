import { apiClient, type ApiResponse } from '@utils/api'

import type { Notification } from './types'

class NotificationService {
  async getNotifications(params?: { page?: number; limit?: number }): Promise<ApiResponse<{ notifications: Notification[]; total: number }>> {
    const query = new URLSearchParams()
    if (params?.page) query.append('page', params.page.toString())
    if (params?.limit) query.append('limit', params.limit.toString())
    const queryString = query.toString()
    return apiClient.request(`/admin/notifications?${queryString}`)
  }

  async createNotification(data: { title: string; message: string; type: string; targetAudience: string }): Promise<ApiResponse<{ notification: Notification }>> {
    return apiClient.request('/admin/notifications', {
      method: 'POST',
      body: JSON.stringify(data),
    })
  }

  async sendNotification(id: string): Promise<ApiResponse<{ success: boolean }>> {
    return apiClient.request(`/admin/notifications/${id}/send`, {
      method: 'POST',
    })
  }
}

export const notificationService = new NotificationService()
export type { Notification }

