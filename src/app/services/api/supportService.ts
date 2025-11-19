import { apiClient, type ApiResponse } from '@utils/api'

import type { SupportRequest } from './types'

class SupportService {
  async getSupportRequests(params?: { page?: number; limit?: number; status?: string; type?: string }): Promise<ApiResponse<{ requests: SupportRequest[]; total: number }>> {
    const query = new URLSearchParams()
    if (params?.page) query.append('page', params.page.toString())
    if (params?.limit) query.append('limit', params.limit.toString())
    if (params?.status) query.append('status', params.status)
    if (params?.type) query.append('type', params.type)
    const queryString = query.toString()
    return apiClient.request(`/admin/support?${queryString}`)
  }

  async updateSupportRequest(id: string, status: string): Promise<ApiResponse<{ request: SupportRequest }>> {
    return apiClient.request(`/admin/support/${id}`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    })
  }
}

export const supportService = new SupportService()
export type { SupportRequest }

