import { Navigate } from 'react-router-dom'
import { useContext } from 'react'
import { AuthContext } from '../../context/AuthContext'

export default function ProtectedRoute({ role, children }) {
  const { role: userRole } = useContext(AuthContext)
  
  if (!userRole) return <Navigate to="/" />
  if (role && userRole !== role) return <Navigate to="/" />
  
  return children
}
