import { createContext, useContext, useState, useEffect, type ReactNode } from 'react'
import { api } from '../api'
import type { User } from '../types'

interface AuthContextValue {
  user: User | null
  loading: boolean
  login: (username: string, password: string) => Promise<void>
  register: (email: string, username: string, password: string) => Promise<void>
  logout: () => void
}

const AuthContext = createContext<AuthContextValue | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const token = localStorage.getItem('token')
    if (!token) { setLoading(false); return }
    api.auth.me()
      .then(u => setUser({ id: u.id, username: u.username, email: u.email }))
      .catch(() => localStorage.removeItem('token'))
      .finally(() => setLoading(false))
  }, [])

  async function login(username: string, password: string) {
    const { access_token } = await api.auth.login(username, password)
    localStorage.setItem('token', access_token)
    const me = await api.auth.me()
    setUser({ id: me.id, username: me.username, email: me.email })
  }

  async function register(email: string, username: string, password: string) {
    await api.auth.register(email, username, password)
    await login(username, password)
  }

  function logout() {
    localStorage.removeItem('token')
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
