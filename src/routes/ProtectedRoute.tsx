import type { ReactNode } from 'react'
import { Navigate, useLocation } from 'react-router-dom'

import { useAuthContext } from '../context/useAuthContext'

interface ProtectedRouteProps {
  children: ReactNode
}

export default function ProtectedRoute({ children }: ProtectedRouteProps) {
  const { isAdminAuthenticated } = useAuthContext()
  const location = useLocation()

  if (!isAdminAuthenticated && !import.meta.env.DEV) {
    return <Navigate to="/login" replace state={{ from: location }} />
  }

  return <>{children}</>
}
