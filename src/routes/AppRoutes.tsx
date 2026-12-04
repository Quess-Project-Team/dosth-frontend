
import type { ReactNode } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'

import { useAuthContext } from '../context/useAuthContext'

import DashboardLayout from '../components/layout/DashboardLayout'

import Dashboard from '../pages/Dashboard/Dashboard'
import Login from '../pages/Auth/Login'
import Customers from '../pages/Customers/Customers'
import KycVerification from '../pages/Helpers/KycVerification'
import HelperManagement from '../pages/Helpers/Helper'
import Users from '../pages/Users/Users'

import Payments from '../pages/Payments/Payments'
import Settings from '../pages/Settings/Settings'

import Bookings from '../pages/Bookings/Bookings'
import BookingDetails from '../pages/Bookings/BookingDetails'
import Categories from '../pages/Categories/Categories'
import AuditLogs from '../pages/AuditLogs/AuditLogs'
import Disputes from '../pages/Disputes/Disputes'
import Reports from '../pages/Reports/Reports'
import Notifications from '../pages/Notifications/Notifications'
import NotFound from '../pages/NotFound/NotFound'

import ProtectedRoute from './ProtectedRoute'
import { ROUTE_PATHS } from './routePaths'

// Redirect users based on their admin authentication status.
function RootRedirect() {
  const { isAdminAuthenticated } = useAuthContext()

  if (import.meta.env.DEV) {
    return <Navigate to={ROUTE_PATHS.dashboard} replace />
  }

  return isAdminAuthenticated ? (
    <Navigate to={ROUTE_PATHS.dashboard} replace />
  ) : (
    <Navigate to={ROUTE_PATHS.login} replace />
  )
}

// Wrap application pages with the dashboard layout and authentication protection.
function appPage(page: ReactNode) {
  const pageWithLayout = <DashboardLayout>{page}</DashboardLayout>

  if (import.meta.env.DEV) {
    return pageWithLayout
  }

  return (
    <ProtectedRoute>
      {pageWithLayout}
    </ProtectedRoute>
  )
}

export default function AppRoutes() {
  const usersRedirect = <Navigate to={ROUTE_PATHS.users} replace />

  return (
    <BrowserRouter>
      <Routes>
        {/* Authentication */}
        <Route
          path={ROUTE_PATHS.login}
          element={
            import.meta.env.DEV ? (
              <Navigate to={ROUTE_PATHS.dashboard} replace />
            ) : (
              <Login />
            )
          }
        />

        {/* Root Redirect */}
        <Route path="/" element={<RootRedirect />} />

        {/* Dashboard */}
        <Route
          path={ROUTE_PATHS.dashboard}
          element={appPage(<Dashboard />)}
        />

        {/* KYC Verification */}
        <Route
          path={ROUTE_PATHS.kyc}
          element={appPage(<KycVerification />)}
        />

        {/* Helper Management */}
        <Route
          path={ROUTE_PATHS.helpers}
          element={appPage(<HelperManagement />)}
        />

        {/* Legacy Helper URL */}
        <Route
          path="/helper"
          element={<Navigate to={ROUTE_PATHS.helpers} replace />}
        />

        {/* Customer Management */}
        <Route
          path={ROUTE_PATHS.customers}
          element={appPage(<Customers />)}
        />

        {/* User Management */}
        <Route
          path={ROUTE_PATHS.users}
          element={appPage(<Users />)}
        />

        {/* Legacy User Redirects */}
        <Route path="/user" element={usersRedirect} />
        <Route path="/user-management" element={usersRedirect} />

        {/* Booking Management */}
        <Route
          path={ROUTE_PATHS.bookings}
          element={appPage(<Bookings />)}
        />

        <Route
          path="/bookings/:id"
          element={appPage(<BookingDetails />)}
        />

        {/* Categories & Pricing */}
        <Route
          path={ROUTE_PATHS.categories}
          element={appPage(<Categories />)}
        />

        <Route
          path="/pricing"
          element={<Navigate to={ROUTE_PATHS.categories} replace />}
        />

        {/* Dispute Management */}
        <Route
          path={ROUTE_PATHS.disputes}
          element={appPage(<Disputes />)}
        />

        {/* Payment Management */}
        <Route
          path={ROUTE_PATHS.payments}
          element={appPage(<Payments />)}
        />

        {/* Reports & Analytics */}
        <Route
          path={ROUTE_PATHS.reports}
          element={appPage(<Reports />)}
        />

        {/* Notifications & Activity */}
        <Route
          path={ROUTE_PATHS.notifications}
          element={appPage(<Notifications />)}
        />

        {/* Audit Logs */}
        <Route
          path={ROUTE_PATHS.auditLogs}
          element={appPage(<AuditLogs />)}
        />

        <Route
          path="/audit"
          element={<Navigate to={ROUTE_PATHS.auditLogs} replace />}
        />

        {/* Settings */}
        <Route
          path={ROUTE_PATHS.settings}
          element={appPage(<Settings />)}
        />

        {/* Not Found */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  )
}
