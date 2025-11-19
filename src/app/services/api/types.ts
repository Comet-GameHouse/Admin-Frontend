export type DashboardStats = {
  totalUsers: number
  activeUsers: number
  newUsersToday: number
  totalSupportRequests: number
  openSupportRequests: number
  systemStatus: 'operational' | 'degraded' | 'down'
}

export type User = {
  id: string
  email: string
  username?: string
  displayName: string
  role: 'player' | 'moderator' | 'admin'
  isVerified: boolean
  createdAt: string
  lastSignInAt?: string
}

export type SupportRequest = {
  id: string
  type: 'bug' | 'feedback'
  email: string
  status: 'open' | 'in-progress' | 'resolved' | 'closed'
  createdAt: string
  content: Record<string, string>
}

export type ActivityLog = {
  id: string
  userId: string
  userEmail?: string
  action: string
  details?: string
  ipAddress?: string
  userAgent?: string
  createdAt: string
}

export type Notification = {
  id: string
  title: string
  message: string
  type: 'info' | 'success' | 'warning' | 'error'
  targetAudience: 'all' | 'verified' | 'unverified'
  createdAt: string
  sentAt?: string
}

export type CommunityEvent = {
  id: string
  title: string
  detail: string
  prizeCoins: number
  eventDate?: string
  isActive: boolean
  createdAt: string
  updatedAt: string
}

export type Crew = {
  id: string
  name: string
  focus: string
  memberCount: number
  isActive: boolean
  createdAt: string
  updatedAt: string
}

export type Game = {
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

