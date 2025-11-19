import { apiClient, type ApiResponse } from '@utils/api'

import type { ActivityLog, User } from './types'

class UserService {
  async getUsers(params?: { page?: number; limit?: number; search?: string }): Promise<ApiResponse<{ users: User[]; total: number; page: number; limit: number }>> {
    const query = new URLSearchParams()
    if (params?.page) query.append('page', params.page.toString())
    if (params?.limit) query.append('limit', params.limit.toString())
    if (params?.search) query.append('search', params.search)
    const queryString = query.toString()
    return apiClient.request(`/admin/users?${queryString}`)
  }

  async getUser(id: string): Promise<ApiResponse<{ user: User; activity: ActivityLog[] }>> {
    return apiClient.request(`/admin/users/${id}`)
  }

  async updateUser(id: string, data: Partial<User>): Promise<ApiResponse<{ user: User }>> {
    return apiClient.request(`/admin/users/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(data),
    })
  }
}

export const userService = new UserService()
export type { User, ActivityLog }

