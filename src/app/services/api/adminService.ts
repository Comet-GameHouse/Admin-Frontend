import { apiClient, type ApiResponse } from '@utils/api'

type DashboardStats = {
  totalUsers: number
  activeUsers: number
  newUsersToday: number
  totalSupportRequests: number
  openSupportRequests: number
  systemStatus: 'operational' | 'degraded' | 'down'
}

type User = {
  id: string
  email: string
  username?: string
  displayName: string
  role: 'player' | 'moderator' | 'admin'
  isVerified: boolean
  createdAt: string
  lastSignInAt?: string
}

type SupportRequest = {
  id: string
  type: 'bug' | 'feedback'
  email: string
  status: 'open' | 'in-progress' | 'resolved' | 'closed'
  createdAt: string
  content: Record<string, string>
}

type ActivityLog = {
  id: string
  userId: string
  userEmail?: string
  action: string
  details?: string
  ipAddress?: string
  userAgent?: string
  createdAt: string
}

type Notification = {
  id: string
  title: string
  message: string
  type: 'info' | 'success' | 'warning' | 'error'
  targetAudience: 'all' | 'verified' | 'unverified'
  createdAt: string
  sentAt?: string
}

type CommunityEvent = {
  id: string
  title: string
  detail: string
  prizeCoins: number
  eventDate?: string
  isActive: boolean
  createdAt: string
  updatedAt: string
}

type Crew = {
  id: string
  name: string
  focus: string
  memberCount: number
  isActive: boolean
  createdAt: string
  updatedAt: string
}

type Game = {
  id: string
  slug: string
  title: string
  tagline?: string
  overview?: string
  mode: string
  icon: string
  gradient: string
  status: 'New' | 'Hot' | 'Featured' | 'Active'
  loadout: string[]
  objectives: string[]
  tips: string[]
  minPlayers: number
  maxPlayers: number
  players: number
  thumbnailUrl?: string | null
  componentUrl?: string | null
  gameServerUrl?: string | null
  isActive: boolean
  createdAt: string
  updatedAt: string
}

class AdminService {
  // Dashboard
  async getDashboardStats(): Promise<ApiResponse<DashboardStats>> {
    return apiClient.request<DashboardStats>('/admin/dashboard/stats')
  }

  // Users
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

  // Support Requests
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

  // Notifications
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

  // Activity Logs
  async getActivityLogs(params?: { page?: number; limit?: number; userId?: string }): Promise<ApiResponse<{ logs: ActivityLog[]; total: number }>> {
    const query = new URLSearchParams()
    if (params?.page) query.append('page', params.page.toString())
    if (params?.limit) query.append('limit', params.limit.toString())
    if (params?.userId) query.append('userId', params.userId)
    const queryString = query.toString()
    return apiClient.request(`/admin/activity?${queryString}`)
  }

  // Monitoring
  async getSystemMetrics(): Promise<ApiResponse<{ metrics: Record<string, any> }>> {
    return apiClient.request('/admin/monitoring/metrics')
  }

  // Community Events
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

  // Crews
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

  // Games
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

export const adminService = new AdminService()
export type { DashboardStats, User, SupportRequest, ActivityLog, Notification, CommunityEvent, Crew, Game }

