// import type { ReactNode } from 'react'
// import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
// import DashboardLayout from '../components/layout/DashboardLayout'
// import Dashboard from '../pages/Dashboard/Dashboard'
// import Login from '../pages/Auth/Login'
// import KycVerification from '../pages/Helpers/KycVerification'
// import NotFound from '../pages/NotFound/NotFound'
// import Users from '../pages/Users/Users'
// import ProtectedRoute from './ProtectedRoute'
// import { ROUTE_PATHS } from './routePaths'

// import Bookings from "../pages/Bookings/Bookings";
// import BookingDetails from "../pages/Bookings/BookingDetails";

// export default function AppRoutes() {
//   const appPage = (page: ReactNode) => {
//     const pageWithLayout = <DashboardLayout>{page}</DashboardLayout>
//     return import.meta.env.DEV ? pageWithLayout : <ProtectedRoute>{pageWithLayout}</ProtectedRoute>
//   }

//   const usersRedirect = <Navigate to={ROUTE_PATHS.users} replace />

//   return (
//     <BrowserRouter>
//       <Routes>
//         <Route path={ROUTE_PATHS.login} element={<Login />} />
//         <Route path="/" element={usersRedirect} />
//         <Route path={ROUTE_PATHS.dashboard} element={appPage(<Dashboard />)} />
//         <Route path={ROUTE_PATHS.kyc} element={appPage(<KycVerification />)} />
//         <Route path={ROUTE_PATHS.users} element={appPage(<Users />)} />
//         <Route path="/user" element={usersRedirect} />
//         <Route path="/user-management" element={usersRedirect} />
//         <Route path="*" element={<NotFound />} />

// <Route path="/bookings" element={<Bookings />} />
// <Route path="/bookings/:id" element={<BookingDetails />} />

//       </Routes>
//     </BrowserRouter>
//   )
// }


import type { ReactNode } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'

import DashboardLayout from '../components/layout/DashboardLayout'

import Dashboard from '../pages/Dashboard/Dashboard'
import Login from '../pages/Auth/Login'
import Customers from '../pages/Customers/Customers'
import KycVerification from '../pages/Helpers/KycVerification'
import NotFound from '../pages/NotFound/NotFound'
import Users from '../pages/Users/Users'

import Bookings from '../pages/Bookings/Bookings'
import BookingDetails from '../pages/Bookings/BookingDetails'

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
          path="/bookings"
          element={appPage(<Bookings />)}
        />

        <Route
          path="/bookings/:id"
          element={appPage(<BookingDetails />)}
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
