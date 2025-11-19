import { apiClient, type ApiResponse } from '@utils/api'

import type { CommunityEvent, Crew } from './types'

class CommunityService {
  async getCommunityEvents(): Promise<ApiResponse<{ events: CommunityEvent[] }>> {
    return apiClient.request('/admin/community/events')
  }

  async createCommunityEvent(data: { title: string; detail: string; prizeCoins?: number; eventDate?: string; isActive?: boolean }): Promise<ApiResponse<{ event: CommunityEvent }>> {
    return apiClient.request('/admin/community/events', {
      method: 'POST',
      body: JSON.stringify(data),
    })
  }

  async updateCommunityEvent(id: string, data: Partial<CommunityEvent>): Promise<ApiResponse<{ event: CommunityEvent }>> {
    return apiClient.request(`/admin/community/events/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(data),
    })
  }

  async deleteCommunityEvent(id: string): Promise<ApiResponse<{ success: boolean }>> {
    return apiClient.request(`/admin/community/events/${id}`, {
      method: 'DELETE',
    })
  }

  async getCrews(): Promise<ApiResponse<{ crews: Crew[] }>> {
    return apiClient.request('/admin/community/crews')
  }

  async createCrew(data: { name: string; focus: string; memberCount?: number; isActive?: boolean }): Promise<ApiResponse<{ crew: Crew }>> {
    return apiClient.request('/admin/community/crews', {
      method: 'POST',
      body: JSON.stringify(data),
    })
  }

  async updateCrew(id: string, data: Partial<Crew>): Promise<ApiResponse<{ crew: Crew }>> {
    return apiClient.request(`/admin/community/crews/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(data),
    })
  }

  async deleteCrew(id: string): Promise<ApiResponse<{ success: boolean }>> {
    return apiClient.request(`/admin/community/crews/${id}`, {
      method: 'DELETE',
    })
  }
}

export const communityService = new CommunityService()
export type { CommunityEvent, Crew }

