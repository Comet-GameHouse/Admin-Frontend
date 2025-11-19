import { apiClient, type ApiResponse } from '@utils/api'

import type { DashboardStats } from './types'

class DashboardService {
  async getDashboardStats(): Promise<ApiResponse<DashboardStats>> {
    return apiClient.request<DashboardStats>('/admin/dashboard/stats')
  }
}

export const dashboardService = new DashboardService()
export type { DashboardStats }

