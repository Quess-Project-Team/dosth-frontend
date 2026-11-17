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

// export default function AppRoutes() {
//   const protectedPage = (page: ReactNode) => (
//     <ProtectedRoute>
//       <DashboardLayout>{page}</DashboardLayout>
//     </ProtectedRoute>
//   )

//   const usersRoute = import.meta.env.DEV ? (
//     <DashboardLayout>
//       <Users />
//     </DashboardLayout>
//   ) : (
//     <ProtectedRoute>
//       <DashboardLayout>
//         <Users />
//       </DashboardLayout>
//     </ProtectedRoute>
//   )

//   const usersRedirect = <Navigate to={ROUTE_PATHS.users} replace />

//   return (
//     <BrowserRouter>
//       <Routes>
//         <Route path={ROUTE_PATHS.login} element={<Login />} />
//         <Route path="/" element={usersRedirect} />
//         <Route path={ROUTE_PATHS.dashboard} element={protectedPage(<Dashboard />)} />
//         <Route path={ROUTE_PATHS.kyc} element={protectedPage(<KycVerification />)} />
//         <Route path={ROUTE_PATHS.users} element={usersRoute} />
//         <Route path="/user" element={usersRedirect} />
//         <Route path="/user-management" element={usersRedirect} />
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
import Users from '../pages/Users/Users'
import { Bookings } from '../pages/Bookings/Bookings'
import NotFound from '../pages/NotFound/NotFound'

import ProtectedRoute from './ProtectedRoute'
import { ROUTE_PATHS } from './routePaths'

export default function AppRoutes() {

  // Reusable layout and route protection
  const appPage = (page: ReactNode) => {
    const content = (
      <DashboardLayout>
        {page}
      </DashboardLayout>
    )

    return import.meta.env.DEV ? (
      content
    ) : (
      <ProtectedRoute>
        {content}
      </ProtectedRoute>
    )
  }

  // Redirect old user routes
  const usersRedirect = (
    <Navigate
      to={ROUTE_PATHS.users}
      replace
    />
  )

  return (
    <BrowserRouter>
      <Routes>

        {/* Login */}
        <Route
          path={ROUTE_PATHS.login}
          element={<Login />}
        />

        {/* Default route */}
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

        {/* Legacy User Routes */}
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

        {/* Not Found */}
        <Route
          path="*"
          element={<NotFound />}
        />

      </Routes>
    </BrowserRouter>
  )
}
