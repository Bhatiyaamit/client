import React, { createContext, useContext, useEffect, useState } from 'react'
import * as authService from '../services/authService'
import api from '../services/api'

const AuthContext = createContext()

export function AuthProvider({ children }){
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Try to fetch current logged in user (if session cookie exists)
    authService.getMe().then(res => {
      setUser(res.data)
    }).catch(() => {
      // no active session or failed to fetch
    }).finally(() => setLoading(false))
  }, [])

  const login = async (payload) => {
    const res = await authService.login(payload)
    setUser(res.data)
    // Fetch full user profile to ensure all fields are populated
    try {
      const fullUser = await authService.getMe()
      setUser(fullUser.data)
    } catch (err) {
      // Fallback to login response if getMe fails
      setUser(res.data)
    }
    return res
  }

  const register = async (payload) => {
    const res = await authService.register(payload)
    setUser(res.data)
    // Fetch full user profile to ensure all fields are populated
    try {
      const fullUser = await authService.getMe()
      setUser(fullUser.data)
    } catch (err) {
      // Fallback to register response if getMe fails
      setUser(res.data)
    }
    return res
  }

  const logout = async () => {
    await authService.logout()
    setUser(null)
    // clear axios defaults if any
  }

  const updateProfile = async (payload) => {
    const res = await authService.updateProfile(payload)
    // update local user with returned data
    setUser(res.data)
    return res
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, updateProfile }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
