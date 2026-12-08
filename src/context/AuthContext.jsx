import React, { createContext, useContext, useState, useEffect, useCallback } from 'react'

const AuthContext = createContext(null)

const STORAGE_KEY = 'campus_event_user'

// Demo users for testing
const DEMO_USERS = {
  'student@campus.edu': { id: 1, email: 'student@campus.edu', name: 'Alex Johnson', role: 'student', avatar: null },
  'admin@campus.edu': { id: 2, email: 'admin@campus.edu', name: 'Dr. Sarah Mitchell', role: 'admin', avatar: null }
}

export function AuthContextProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  // Initialize auth from localStorage
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored) {
      try {
        setUser(JSON.parse(stored))
      } catch {
        localStorage.removeItem(STORAGE_KEY)
      }
    }
    setLoading(false)
  }, [])

  const login = useCallback((email, password) => {
    // Demo authentication - in real app, this would be an API call
    const demoUser = DEMO_USERS[email]
    if (demoUser && password === 'demo123') {
      const userData = { ...demoUser }
      setUser(userData)
      localStorage.setItem(STORAGE_KEY, JSON.stringify(userData))
      return { success: true, user: userData }
    }
    return { success: false, error: 'Invalid credentials. Use demo123 as password.' }
  }, [])

  const logout = useCallback(() => {
    setUser(null)
    localStorage.removeItem(STORAGE_KEY)
  }, [])

  const register = useCallback((name, email, password, role = 'student') => {
    // Check if user already exists
    if (DEMO_USERS[email]) {
      return { success: false, error: 'Email already registered' }
    }

    const newUser = {
      id: Date.now(),
      email,
      name,
      role,
      avatar: null
    }

    // In a real app, this would be an API call
    setUser(newUser)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newUser))
    return { success: true, user: newUser }
  }, [])

  const updateProfile = useCallback((updates) => {
    const updatedUser = { ...user, ...updates }
    setUser(updatedUser)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedUser))
    return updatedUser
  }, [user])

  const value = {
    user,
    loading,
    login,
    logout,
    register,
    updateProfile,
    isAuthenticated: !!user,
    isAdmin: user?.role === 'admin',
    isStudent: user?.role === 'student'
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within AuthContextProvider')
  }
  return context
}