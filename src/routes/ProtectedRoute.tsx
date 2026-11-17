// import type { ReactNode } from 'react'
// import { Navigate, useLocation } from 'react-router-dom'
// import { useAuthContext } from '../context/AuthContext'

// export default function ProtectedRoute({ children }: { children: ReactNode }) {
//   const { isAdminAuthenticated } = useAuthContext()
//   const location = useLocation()

//   return isAdminAuthenticated ? (
//     <>{children}</>
//   ) : (
//     <Navigate to="/login" replace state={{ from: location }} />
//   )
// }

import type { ReactNode } from 'react'
import { Navigate, useLocation } from 'react-router-dom'

import { useAuthContext } from '../context/AuthContext'

interface ProtectedRouteProps {
  children: ReactNode
}

export default function ProtectedRoute({
  children,
}: ProtectedRouteProps) {
  const { isAdminAuthenticated } = useAuthContext()
  const location = useLocation()

  if (!isAdminAuthenticated) {
    return (
      <Navigate
        to="/login"
        replace
        state={{ from: location }}
      />
    )
  }

  return <>{children}</>
}
