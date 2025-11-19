import { apiClient, type ApiResponse } from '@utils/api'

import type { ActivityLog } from './types'

class ActivityService {
  async getActivityLogs(params?: { page?: number; limit?: number; userId?: string }): Promise<ApiResponse<{ logs: ActivityLog[]; total: number }>> {
    const query = new URLSearchParams()
    if (params?.page) query.append('page', params.page.toString())
    if (params?.limit) query.append('limit', params.limit.toString())
    if (params?.userId) query.append('userId', params.userId)
    const queryString = query.toString()
    return apiClient.request(`/admin/activity?${queryString}`)
  }
}

export const activityService = new ActivityService()
export type { ActivityLog }

