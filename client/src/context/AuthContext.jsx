import { createContext, useState, useEffect } from 'react'

export const AuthContext = createContext()

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [role, setRole] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const token = localStorage.getItem('token')
    const storedRole = localStorage.getItem('role')
    if (token) {
        setRole(storedRole)
    }
    setLoading(false)
  }, [])

  const login = (data) => {
    localStorage.setItem('token', data.token)
    localStorage.setItem('role', data.role)
    setRole(data.role)
  }

  const logout = () => {
    localStorage.clear()
    setRole(null)
  }

  return (
    <AuthContext.Provider value={{ role, login, logout, loading }}>
      {!loading && children}
    </AuthContext.Provider>
  )
}
