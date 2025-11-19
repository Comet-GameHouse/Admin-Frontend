import { createContext } from 'react'

type User = {
  id: string
  email: string
  displayName: string
  role: 'admin' | 'moderator'
}

type AuthContextValue = {
  user: User | null
  isAuthenticated: boolean
  isLoading: boolean
  signIn: (email: string, password: string) => Promise<void>
  logout: () => void
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined)

export default AuthContext
export type { AuthContextValue, User }

