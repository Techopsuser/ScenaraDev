'use client'

import { useEffect, useState, useCallback } from 'react'
import { useSession, signIn, signOut } from 'next-auth/react'

export interface CurrentUser {
  id: string
  email: string
  name: string | null
  image: string | null
  title?: string | null
  company?: string | null
  plan?: string
  xp?: number
  level?: number
  role?: string
  streak?: number
}

export function useAuth() {
  const { data: session, status } = useSession()
  const [user, setUser] = useState<CurrentUser | null>(null)
  const [loading, setLoading] = useState(true)

  const refresh = useCallback(async () => {
    if (status !== 'authenticated') {
      setUser(null)
      setLoading(false)
      return
    }
    try {
      const res = await fetch('/api/auth/me', { cache: 'no-store' })
      if (res.ok) {
        const data = await res.json()
        setUser(data.user)
      } else {
        setUser(null)
      }
    } catch {
      setUser(null)
    } finally {
      setLoading(false)
    }
  }, [status])

  useEffect(() => {
    refresh()
  }, [refresh])

  const login = useCallback((email: string, password: string) => {
    return signIn('credentials', { email, password, redirect: false })
  }, [])

  const logout = useCallback(() => {
    return signOut({ redirect: false })
  }, [])

  return {
    user,
    isAuthenticated: !!user,
    isLoading: status === 'loading' || (status === 'authenticated' && !user),
    login,
    logout,
    refresh,
  }
}
