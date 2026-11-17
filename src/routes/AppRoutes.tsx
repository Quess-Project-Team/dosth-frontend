// import type { ReactNode } from 'react'
// import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'

// import DashboardLayout from '../components/layout/DashboardLayout'

// import Dashboard from '../pages/Dashboard/Dashboard'
// import Login from '../pages/Auth/Login'
// import Customers from '../pages/Customers/Customers'
// import KycVerification from '../pages/Helpers/KycVerification'
// import HelperManagement from '../pages/Helpers/Helper'
// import Users from '../pages/Users/Users'
// import Bookings from '../pages/Bookings/Bookings'
// import BookingDetails from '../pages/Bookings/BookingDetails'
// import Categories from '../pages/Categories/Categories'
// import AuditLogs from '../pages/AuditLogs/AuditLogs'
// import NotFound from '../pages/NotFound/NotFound'

// import ProtectedRoute from './ProtectedRoute'
// import { ROUTE_PATHS } from './routePaths'

// export default function AppRoutes() {
//   // Common page wrapper
//   const appPage = (page: ReactNode) => {
//     const pageWithLayout = <DashboardLayout>{page}</DashboardLayout>

//     return import.meta.env.DEV ? pageWithLayout : <ProtectedRoute>{pageWithLayout}</ProtectedRoute>
//   }

//   // Redirect to Users page
//   const usersRedirect = <Navigate to={ROUTE_PATHS.users} replace />

//   return (
//     <BrowserRouter>
//       <Routes>
//         {/* Authentication */}
//         <Route path={ROUTE_PATHS.login} element={<Login />} />

//         {/* Default Redirect */}
//         <Route path="/" element={usersRedirect} />

//         {/* Dashboard */}
//         <Route path={ROUTE_PATHS.dashboard} element={appPage(<Dashboard />)} />

//         {/* KYC Verification */}
//         <Route path={ROUTE_PATHS.kyc} element={appPage(<KycVerification />)} />

//         {/* Customer Management */}
//         <Route path={ROUTE_PATHS.customers} element={appPage(<Customers />)} />

//         {/* User Management */}
//         <Route path={ROUTE_PATHS.users} element={appPage(<Users />)} />

//         {/* Legacy User Redirects */}
//         <Route path="/user" element={usersRedirect} />
//         <Route path="/user-management" element={usersRedirect} />

//         {/* Booking Management */}
//         <Route path={ROUTE_PATHS.bookings} element={appPage(<Bookings />)} />
//         <Route path="/bookings/:id" element={appPage(<BookingDetails />)} />

//         {/* Categories & Pricing */}
//         <Route path={ROUTE_PATHS.categories} element={appPage(<Categories />)} />
//         <Route path="/pricing" element={<Navigate to={ROUTE_PATHS.categories} replace />} />

//         {/* Audit Logs */}
//         <Route path={ROUTE_PATHS.auditLogs} element={appPage(<AuditLogs />)} />
//         <Route path="/audit" element={<Navigate to={ROUTE_PATHS.auditLogs} replace />} />

//         {/* Not Found */}
//         <Route path="*" element={<NotFound />} />
//       </Routes>
//     </BrowserRouter>
//   )
// }

import type { ReactNode } from 'react'
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
} from 'react-router-dom'

import DashboardLayout from '../components/layout/DashboardLayout'

import Dashboard from '../pages/Dashboard/Dashboard'
import Login from '../pages/Auth/Login'
import Customers from '../pages/Customers/Customers'
import KycVerification from '../pages/Helpers/KycVerification'
import HelperManagement from '../pages/Helpers/Helper'
import Users from '../pages/Users/Users'
import Bookings from '../pages/Bookings/Bookings'
import BookingDetails from '../pages/Bookings/BookingDetails'
import Categories from '../pages/Categories/Categories'
import AuditLogs from '../pages/AuditLogs/AuditLogs'
import NotFound from '../pages/NotFound/NotFound'

import ProtectedRoute from './ProtectedRoute'
import { ROUTE_PATHS } from './routePaths'

export default function AppRoutes() {

  // Common page wrapper
  const appPage = (page: ReactNode) => {
    const pageWithLayout = (
      <DashboardLayout>{page}</DashboardLayout>
    )

    return import.meta.env.DEV
      ? pageWithLayout
      : <ProtectedRoute>{pageWithLayout}</ProtectedRoute>
  }

  // Redirect to Users page
  const usersRedirect = (
    <Navigate to={ROUTE_PATHS.users} replace />
  )

  return (
    <BrowserRouter>
      <Routes>

        {/* Authentication */}
        <Route
          path={ROUTE_PATHS.login}
          element={<Login />}
        />

        {/* Default Redirect */}
        <Route
          path="/"
          element={usersRedirect}
        />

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
          path="/helpers"
          element={appPage(<HelperManagement />)}
        />

        {/* Optional legacy Helper URL */}
        <Route
          path="/helper"
          element={<Navigate to="/helpers" replace />}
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
        <Route
          path="/user"
          element={usersRedirect}
        />

        <Route
          path="/user-management"
          element={usersRedirect}
        />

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
          element={
            <Navigate
              to={ROUTE_PATHS.categories}
              replace
            />
          }
        />

        {/* Audit Logs */}
        <Route
          path={ROUTE_PATHS.auditLogs}
          element={appPage(<AuditLogs />)}
        />

        <Route
          path="/audit"
          element={
            <Navigate
              to={ROUTE_PATHS.auditLogs}
              replace
            />
          }
        />

        {/* Not Found */}
        <Route
          path="*"
          element={<NotFound />}
        />

      </Routes>
    </BrowserRouter>
  )
}
