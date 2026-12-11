import { createContext, useContext } from 'react'

export const STORAGE_KEY = 'abhms-auth-user'

export type AuthRole = 'owner' | 'tenant' | 'applicant'

export interface AuthUser {
  id: string
  name: string
  email: string
  role: AuthRole
}

export interface LoginCredentials {
  email: string
  password: string
  role: AuthRole
  name?: string
}

export interface AuthContextValue {
  user: AuthUser | null
  isAuthenticated: boolean
  login: (credentials: LoginCredentials) => void
  logout: () => void
}

export const AuthContext = createContext<AuthContextValue | undefined>(
  undefined,
)

export function isAuthRole(value: unknown): value is AuthRole {
  return value === 'owner' || value === 'tenant' || value === 'applicant'
}

export function isAuthUser(value: unknown): value is AuthUser {
  if (typeof value !== 'object' || value === null) {
    return false
  }

  const candidate = value as Record<string, unknown>
  return (
    typeof candidate.id === 'string' &&
    typeof candidate.name === 'string' &&
    typeof candidate.email === 'string' &&
    isAuthRole(candidate.role)
  )
}

export function loadStoredUser(): AuthUser | null {
  const storedUser = window.localStorage.getItem(STORAGE_KEY)
  if (storedUser === null) {
    return null
  }

  let parsedUser: unknown
  try {
    parsedUser = JSON.parse(storedUser)
  } catch (error) {
    window.localStorage.removeItem(STORAGE_KEY)
    throw new Error('The saved mock session contains invalid JSON.', {
      cause: error,
    })
  }

  if (!isAuthUser(parsedUser)) {
    window.localStorage.removeItem(STORAGE_KEY)
    throw new Error('The saved mock session has an invalid user profile.')
  }

  return parsedUser
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider.')
  }

  return context
}
