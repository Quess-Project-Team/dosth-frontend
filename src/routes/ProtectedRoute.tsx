import type { ReactNode } from 'react'
import { Navigate, useLocation } from 'react-router-dom'

import { useAuthContext } from '../context/useAuthContext'
import { tokenStorage } from '../utils/tokenStorage'

interface ProtectedRouteProps {
  children: ReactNode
}

export default function ProtectedRoute({ children }: ProtectedRouteProps) {
  const { isAdminAuthenticated } = useAuthContext()
  const location = useLocation()

  if (!isAdminAuthenticated) {
    return <Navigate to="/login" replace state={{ from: location }} />
  }

  if (tokenStorage.getMustChangePassword() && location.pathname !== '/forced-change-password') {
    return <Navigate to="/forced-change-password" replace />
  }

  return <>{children}</>
}
