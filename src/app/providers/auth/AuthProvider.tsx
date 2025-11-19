import { useState, useEffect, useCallback, type ReactNode } from 'react'
import AuthContext, { type User } from './AuthContext'
import { apiClient } from '@utils/api'

type AuthProviderProps = {
  children: ReactNode
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  const checkAuth = useCallback(async () => {
    try {
      const token = apiClient.getToken()
      if (!token) {
        setIsLoading(false)
        return
      }

      const response = await apiClient.request<{ user: User }>('/users/profile')
      if (response.success && response.data?.user) {
        const userData = response.data.user
        // Only allow admin and moderator roles
        if (userData.role === 'admin' || userData.role === 'moderator') {
          setUser(userData as User)
        } else {
          apiClient.clearTokens()
        }
      } else {
        apiClient.clearTokens()
      }
    } catch (error) {
      console.error('Auth check failed:', error)
      apiClient.clearTokens()
    } finally {
      setIsLoading(false)
    }
  }, [])

  useEffect(() => {
    checkAuth()
  }, [checkAuth])

  const signIn = useCallback(async (identifier: string, password: string) => {
    try {
      const response = await apiClient.request<{ token: string; refreshToken: string; user: User }>(
        '/auth/signin',
        {
          method: 'POST',
          body: JSON.stringify({ identifier, password }),
          skipAuth: true,
        },
      )

      if (response.success && response.data) {
        apiClient.setToken(response.data.token)
        apiClient.setRefreshToken(response.data.refreshToken)
        
        const userData = response.data.user
        if (userData.role === 'admin' || userData.role === 'moderator') {
          setUser(userData as User)
        } else {
          throw new Error('Access denied. Admin or moderator role required.')
        }
      } else {
        throw new Error(response.message || 'Sign in failed')
      }
    } catch (error) {
      console.error('Sign in failed:', error)
      throw error
    }
  }, [])

  const logout = useCallback(() => {
    apiClient.clearTokens()
    setUser(null)
  }, [])

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        isLoading,
        signIn,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

