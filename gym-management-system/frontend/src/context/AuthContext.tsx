import { useState, type ReactNode } from 'react'
import api from '../services/api'
import {
  AuthContext,
  type AuthContextValue,
  type AuthResponse,
  type AuthUser,
} from './auth-context'

function readStoredUser(): AuthUser | null {
  const storedUser = localStorage.getItem('gym_user')

  if (!storedUser) {
    return null
  }

  try {
    return JSON.parse(storedUser) as AuthUser
  } catch {
    localStorage.removeItem('gym_user')
    return null
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(readStoredUser)
  const [token, setToken] = useState(() => localStorage.getItem('gym_token'))

  function saveSession(response: AuthResponse) {
    localStorage.setItem('gym_token', response.token)
    localStorage.setItem('gym_user', JSON.stringify(response.user))
    setToken(response.token)
    setUser(response.user)
  }

  async function login(email: string, password: string) {
    const response = await api.post<AuthResponse>('/auth/login', { email, password })
    saveSession(response.data)
  }

  async function register(name: string, email: string, password: string) {
    const response = await api.post<AuthResponse>('/auth/register', {
      name,
      email,
      password,
    })
    saveSession(response.data)
  }

  function logout() {
    localStorage.removeItem('gym_token')
    localStorage.removeItem('gym_user')
    setToken(null)
    setUser(null)
  }

  const value: AuthContextValue = {
    user,
    isAuthenticated: Boolean(token && user),
    login,
    register,
    logout,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
