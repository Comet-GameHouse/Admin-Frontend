import { apiClient, type ApiResponse } from '@utils/api'

import type { Game } from './types'

class GameService {
  async getGames(params?: { page?: number; limit?: number; search?: string }): Promise<ApiResponse<{ games: Game[]; total: number; page: number; limit: number }>> {
    const query = new URLSearchParams()
    if (params?.page) query.append('page', params.page.toString())
    if (params?.limit) query.append('limit', params.limit.toString())
    if (params?.search) query.append('search', params.search)
    const queryString = query.toString()
    return apiClient.request(`/admin/games?${queryString}`)
  }

  async getGame(id: string): Promise<ApiResponse<{ game: Game }>> {
    return apiClient.request(`/admin/games/${id}`)
  }

  async createGame(data: Partial<Game>): Promise<ApiResponse<{ game: Game }>> {
    return apiClient.request('/admin/games', {
      method: 'POST',
      body: JSON.stringify(data),
    })
  }

  async updateGame(id: string, data: Partial<Game>): Promise<ApiResponse<{ game: Game }>> {
    return apiClient.request(`/admin/games/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(data),
    })
  }

  async deleteGame(id: string): Promise<ApiResponse<{ message: string }>> {
    return apiClient.request(`/admin/games/${id}`, {
      method: 'DELETE',
    })
  }
}

export const gameService = new GameService()
export type { Game }

