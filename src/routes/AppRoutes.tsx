import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import DashboardLayout from '../components/layout/DashboardLayout'
import Login from '../pages/Auth/Login'
import Users from '../pages/Users/Users'
import NotFound from '../pages/NotFound/NotFound'
import ProtectedRoute from './ProtectedRoute'
import { ROUTE_PATHS } from './routePaths'

export default function AppRoutes() {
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
        <Route path="/dashboard" element={usersRedirect} />
        <Route path={ROUTE_PATHS.users} element={usersRoute} />
        <Route path="/user" element={usersRedirect} />
        <Route path="/user-management" element={usersRedirect} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  )
}




