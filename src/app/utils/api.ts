type ApiResponse<T = unknown> = {
  success: boolean
  message?: string
  data?: T
  errors?: Array<{ msg: string; param?: string }>
  error?: string
}

type RequestConfig = RequestInit & {
  skipAuth?: boolean
}

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api'

class ApiClient {
  protected baseURL: string

  constructor(baseURL: string) {
    this.baseURL = baseURL
  }

  getToken(): string | null {
    if (typeof window === 'undefined') return null
    return localStorage.getItem('auth_token')
  }

  getRefreshToken(): string | null {
    if (typeof window === 'undefined') return null
    return localStorage.getItem('refresh_token')
  }

  setToken(token: string): void {
    if (typeof window === 'undefined') return
    localStorage.setItem('auth_token', token)
  }

  setRefreshToken(refreshToken: string): void {
    if (typeof window === 'undefined') return
    localStorage.setItem('refresh_token', refreshToken)
  }

  clearTokens(): void {
    if (typeof window === 'undefined') return
    localStorage.removeItem('auth_token')
    localStorage.removeItem('refresh_token')
    localStorage.removeItem('token')
    localStorage.removeItem('user')
  }

  private async refreshAccessToken(): Promise<string | null> {
    const refreshToken = this.getRefreshToken()
    if (!refreshToken) return null

    try {
      const response = await fetch(`${this.baseURL}/auth/refresh`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ refreshToken }),
      })

      if (response.ok) {
        const result: ApiResponse<{ token: string; refreshToken: string }> = await response.json()
        if (result.success && result.data) {
          this.setToken(result.data.token)
          this.setRefreshToken(result.data.refreshToken)
          return result.data.token
        }
      }
    } catch (error) {
      console.error('Token refresh failed:', error)
    }

    return null
  }

  async request<T = unknown>(endpoint: string, config: RequestConfig = {}): Promise<ApiResponse<T>> {
    const { skipAuth = false, ...fetchConfig } = config
    const token = this.getToken()

    const headers: HeadersInit = {
      'Content-Type': 'application/json',
      ...fetchConfig.headers,
    }

    if (!skipAuth && token) {
      headers['Authorization'] = `Bearer ${token}`
    }

    // Stringify body if it's an object (not already a string)
    const body = fetchConfig.body
      ? typeof fetchConfig.body === 'string'
        ? fetchConfig.body
        : JSON.stringify(fetchConfig.body)
      : undefined

    try {
      let response = await fetch(`${this.baseURL}${endpoint}`, {
        ...fetchConfig,
        headers,
        body,
      })

      // Handle 401 - try token refresh
      if (response.status === 401 && !skipAuth && token) {
        const newToken = await this.refreshAccessToken()
        if (newToken) {
          headers['Authorization'] = `Bearer ${newToken}`
          response = await fetch(`${this.baseURL}${endpoint}`, {
            ...fetchConfig,
            headers,
            body,
          })
        } else {
          this.clearTokens()
          if (typeof window !== 'undefined') {
            window.location.href = '/sign-in'
          }
          throw new Error('Authentication failed')
        }
      }

      const data: ApiResponse<T> = await response.json()

      if (!response.ok) {
        throw new Error(data.message || data.error || 'Request failed')
      }

      return data
    } catch (error) {
      console.error('API request failed:', error)
      throw error
    }
  }
}

export const apiClient = new ApiClient(API_BASE_URL)
export type { ApiResponse, RequestConfig }

