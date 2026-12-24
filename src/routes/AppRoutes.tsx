import type { ReactNode } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'

import { useAuthContext } from '../context/useAuthContext'

import DashboardLayout from '../components/layout/DashboardLayout'

import Dashboard from '../pages/Dashboard/Dashboard'
import Login from '../pages/Auth/Login'
import PolicyDocument from '../pages/PolicyDocument/PolicyDocument'
import Customers from '../pages/Customers/Customers'
import KycVerification from '../pages/Helpers/KycVerification'
import HelperManagement from '../pages/Helpers/Helper'
import Users from '../pages/Users/Users'

import Payments from '../pages/Payments/Payments'
import Settings from '../pages/Settings/Settings'

import Bookings from '../pages/Bookings/Bookings'
import BookingDetails from '../pages/Bookings/BookingDetails'
import Categories from '../pages/Categories/Categories'
import ServiceConfigurations from '../pages/ServiceConfigurations/ServiceConfigurations'
import Promotions from '../pages/Promotions/Promotions'
import AuditLogs from '../pages/AuditLogs/AuditLogs'
import Disputes from '../pages/Disputes/Disputes'
import Reports from '../pages/Reports/Reports'
import Notifications from '../pages/Notifications/Notifications'
import NotFound from '../pages/NotFound/NotFound'
import AdminManagement from '../pages/Admins/AdminManagement'
import LegalContent from '../pages/LegalContent'
import ChangePassword from '../pages/ChangePassword/ChangePassword'
import ForcedChangePassword from '../pages/ChangePassword/ForcedChangePassword'

import ProtectedRoute from './ProtectedRoute'
import { ROUTE_PATHS } from './routePaths'
import { tokenStorage } from '../utils/tokenStorage'

function RootRedirect() {
  const { isAdminAuthenticated } = useAuthContext()

  return <Navigate to={isAdminAuthenticated ? ROUTE_PATHS.dashboard : ROUTE_PATHS.login} replace />
}

// Wrap application pages with the dashboard layout and authentication protection.
function appPage(page: ReactNode) {
  const pageWithLayout = <DashboardLayout>{page}</DashboardLayout>

  return <ProtectedRoute>{pageWithLayout}</ProtectedRoute>
}

function PublicPageWithPasswordGate({ children }: { children: ReactNode }) {
  const { isAdminAuthenticated } = useAuthContext()

  if (isAdminAuthenticated && tokenStorage.getMustChangePassword()) {
    return <Navigate to={ROUTE_PATHS.forcedChangePassword} replace />
  }

  return <>{children}</>
}

export default function AppRoutes() {
  const usersRedirect = <Navigate to={ROUTE_PATHS.users} replace />

  return (
    <BrowserRouter>
      <Routes>
        {/* Authentication */}
        <Route path={ROUTE_PATHS.login} element={<Login />} />
        <Route
          path={ROUTE_PATHS.termsAndConditions}
          element={
            <PublicPageWithPasswordGate>
              <PolicyDocument title="Terms & Conditions" />
            </PublicPageWithPasswordGate>
          }
        />
        <Route
          path={ROUTE_PATHS.privacyPolicy}
          element={
            <PublicPageWithPasswordGate>
              <PolicyDocument title="Privacy Policy" />
            </PublicPageWithPasswordGate>
          }
        />

        {/* Root Redirect */}
        <Route path="/" element={<RootRedirect />} />

        {/* Dashboard */}
        <Route path={ROUTE_PATHS.dashboard} element={appPage(<Dashboard />)} />

        {/* KYC Verification */}
        <Route path={ROUTE_PATHS.kyc} element={appPage(<KycVerification />)} />

        {/* Helper Management */}
        <Route path={ROUTE_PATHS.helpers} element={appPage(<HelperManagement />)} />

        {/* Legacy Helper URL */}
        <Route path="/helper" element={<Navigate to={ROUTE_PATHS.helpers} replace />} />

        {/* Customers */}
        <Route path={ROUTE_PATHS.customers} element={appPage(<Customers />)} />

        {/* Users */}
        <Route path={ROUTE_PATHS.users} element={appPage(<Users />)} />

        <Route path="/user" element={usersRedirect} />
        <Route path="/user-management" element={usersRedirect} />

        {/* Bookings */}
        <Route path={ROUTE_PATHS.bookings} element={appPage(<Bookings />)} />

        <Route path="/bookings/:id" element={appPage(<BookingDetails />)} />

        {/* <Route path="/bookings/:id" element={<BookingDetails />} /> */}

        {/* Categories */}
        <Route path={ROUTE_PATHS.categories} element={appPage(<Categories />)} />
        <Route
          path={ROUTE_PATHS.serviceConfigurations}
          element={appPage(<ServiceConfigurations />)}
        />
        <Route path={ROUTE_PATHS.promotions} element={appPage(<Promotions />)} />

        <Route path="/pricing" element={<Navigate to={ROUTE_PATHS.categories} replace />} />

        {/* Disputes */}
        <Route path={ROUTE_PATHS.disputes} element={appPage(<Disputes />)} />

        {/* Payments */}
        <Route path={ROUTE_PATHS.payments} element={appPage(<Payments />)} />

        {/* Reports */}
        <Route path={ROUTE_PATHS.reports} element={appPage(<Reports />)} />

        {/* Notifications & Activity */}
        <Route path={ROUTE_PATHS.notifications} element={appPage(<Notifications />)} />
        <Route
          path={ROUTE_PATHS.notificationsActivity}
          element={<Navigate to={ROUTE_PATHS.notifications} replace />}
        />
        <Route
          path={ROUTE_PATHS.notificationsActivityPath}
          element={<Navigate to={ROUTE_PATHS.notifications} replace />}
        />
        <Route
          path={ROUTE_PATHS.notification}
          element={<Navigate to={ROUTE_PATHS.notifications} replace />}
        />

        {/* Audit Logs */}
        <Route path={ROUTE_PATHS.auditLogs} element={appPage(<AuditLogs />)} />

        <Route path="/audit" element={<Navigate to={ROUTE_PATHS.auditLogs} replace />} />

        {/* Settings */}
        <Route path={ROUTE_PATHS.settings} element={appPage(<Settings />)} />

        {/* Admin management and password security */}
        <Route path={ROUTE_PATHS.admins} element={appPage(<AdminManagement />)} />
        <Route path={ROUTE_PATHS.legalContent} element={appPage(<LegalContent />)} />
        <Route path={ROUTE_PATHS.changePassword} element={appPage(<ChangePassword />)} />
        <Route
          path={ROUTE_PATHS.forcedChangePassword}
          element={
            <ProtectedRoute>
              <ForcedChangePassword />
            </ProtectedRoute>
          }
        />

        {/* Not Found */}
        <Route
          path="*"
          element={
            <PublicPageWithPasswordGate>
              <NotFound />
            </PublicPageWithPasswordGate>
          }
        />
      </Routes>
    </BrowserRouter>
  )
}
