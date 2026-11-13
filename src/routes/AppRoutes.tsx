import type { ReactNode } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import DashboardLayout from '../components/layout/DashboardLayout'
import Dashboard from '../pages/Dashboard/Dashboard'
import Login from '../pages/Auth/Login'
import KycVerification from '../pages/Helpers/KycVerification'
import NotFound from '../pages/NotFound/NotFound'
import Users from '../pages/Users/Users'
import ProtectedRoute from './ProtectedRoute'
import { ROUTE_PATHS } from './routePaths'

export default function AppRoutes() {
  const protectedPage = (page: ReactNode) => (
    <ProtectedRoute>
      <DashboardLayout>{page}</DashboardLayout>
    </ProtectedRoute>
  )

  const usersRoute = import.meta.env.DEV ? (
    <DashboardLayout>
      <Users />
    </DashboardLayout>
  ) : (
    <ProtectedRoute>
      <DashboardLayout>
        <Users />
      </DashboardLayout>
    </ProtectedRoute>
  )

  const usersRedirect = <Navigate to={ROUTE_PATHS.users} replace />

  return (
    <BrowserRouter>
      <Routes>
        <Route path={ROUTE_PATHS.login} element={<Login />} />
        <Route path="/" element={usersRedirect} />
        <Route
          path={ROUTE_PATHS.dashboard}
          element={protectedPage(<Dashboard />)}
        />
        <Route
          path={ROUTE_PATHS.kyc}
          element={protectedPage(<KycVerification />)}
        />
        <Route path={ROUTE_PATHS.users} element={usersRoute} />
        <Route path="/user" element={usersRedirect} />
        <Route path="/user-management" element={usersRedirect} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  )
}




