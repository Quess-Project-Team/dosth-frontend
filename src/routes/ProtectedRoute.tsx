import type { ReactNode } from 'react'
import { Navigate, useLocation } from 'react-router-dom'
// import { useAuthContext } from '../context/AuthContext'/
import { useAuthContext } from '../context/useAuthContext'

export default function ProtectedRoute({ children }: { children: ReactNode }) {
  const { isAdminAuthenticated } = useAuthContext()
  const location = useLocation()

  return isAdminAuthenticated ? (
    <>{children}</>
  ) : (
    <Navigate to="/login" replace state={{ from: location }} />
  )
}
