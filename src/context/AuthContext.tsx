import { useState, type ReactNode } from 'react'
import {
  AuthContext,
  STORAGE_KEY,
  isAuthRole,
  loadStoredUser,
  type AuthUser,
  type LoginCredentials,
} from './auth-context'

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(loadStoredUser)

  function login({ email, password, role, name }: LoginCredentials) {
    const normalizedEmail = email.trim().toLowerCase()
    if (!normalizedEmail || !password.trim()) {
      throw new Error('Email and password are required for mock login.')
    }
    if (!isAuthRole(role)) {
      throw new Error('Choose a valid account role to sign in.')
    }

    const mockUser: AuthUser = {
      id: normalizedEmail,
      name: name?.trim() || normalizedEmail.split('@')[0],
      email: normalizedEmail,
      role,
    }

    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(mockUser))
    setUser(mockUser)
  }

  function logout() {
    window.localStorage.removeItem(STORAGE_KEY)
    setUser(null)
  }

  return (
    <AuthContext.Provider
      value={{ user, isAuthenticated: user !== null, login, logout }}
    >
      {children}
    </AuthContext.Provider>
  )
}
