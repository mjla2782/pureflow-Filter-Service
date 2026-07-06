import { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'

interface Customer {
  id: string
  name: string
  email: string
  phone?: string
  address?: string
  city?: string
  zip?: string
  filterSize?: string
  airHandlerModel?: string
  filterTier?: string
  schedule?: string
  multiUnitCount?: number
}

interface AuthContextType {
  customer: Customer | null
  token: string | null
  loading: boolean
  login: (email: string, password: string) => Promise<void>
  signup: (data: { name: string; email: string; password: string; phone?: string; address?: string; city?: string; zip?: string; filterSize?: string }) => Promise<void>
  logout: () => void
  updateProfile: (data: Partial<Customer>) => Promise<void>
}

const AuthContext = createContext<AuthContextType | null>(null)

const API = '/api'

export function AuthProvider({ children }: { children: ReactNode }) {
  const [customer, setCustomer] = useState<Customer | null>(null)
  const [token, setToken] = useState<string | null>(localStorage.getItem('pureflow_token'))
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (token) {
      fetch(`${API}/account`, {
        headers: { Authorization: `Bearer ${token}` },
      })
        .then((res) => {
          if (!res.ok) throw new Error('Token invalid')
          return res.json()
        })
        .then((data) => setCustomer(data))
        .catch(() => {
          localStorage.removeItem('pureflow_token')
          setToken(null)
          setCustomer(null)
        })
        .finally(() => setLoading(false))
    } else {
      setLoading(false)
    }
  }, [token])

  const login = async (email: string, password: string) => {
    const res = await fetch(`${API}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    })
    const data = await res.json()
    if (!res.ok) throw new Error(data.error || 'Login failed')
    localStorage.setItem('pureflow_token', data.token)
    setToken(data.token)
    setCustomer(data.customer)
  }

  const signup = async (formData: { name: string; email: string; password: string; phone?: string; address?: string; city?: string; zip?: string; filterSize?: string }) => {
    const res = await fetch(`${API}/auth/signup`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData),
    })
    const data = await res.json()
    if (!res.ok) throw new Error(data.error || 'Signup failed')
    localStorage.setItem('pureflow_token', data.token)
    setToken(data.token)
    setCustomer(data.customer)
  }

  const logout = () => {
    localStorage.removeItem('pureflow_token')
    setToken(null)
    setCustomer(null)
  }

  const updateProfile = async (updates: Partial<Customer>) => {
    const res = await fetch(`${API}/account`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(updates),
    })
    if (!res.ok) throw new Error('Failed to update profile')
    setCustomer((prev) => (prev ? { ...prev, ...updates } : null))
  }

  return (
    <AuthContext.Provider value={{ customer, token, loading, login, signup, logout, updateProfile }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}