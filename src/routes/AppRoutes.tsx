// import type { ReactNode } from 'react'
// import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
<<<<<<< HEAD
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

=======

// import DashboardLayout from '../components/layout/DashboardLayout'

// import Dashboard from '../pages/Dashboard/Dashboard'
// import Login from '../pages/Auth/Login'
// import Customers from '../pages/Customers/Customers'
// import KycVerification from '../pages/Helpers/KycVerification'
// import NotFound from '../pages/NotFound/NotFound'
// import Users from '../pages/Users/Users'

// import Bookings from '../pages/Bookings/Bookings'
// import BookingDetails from '../pages/Bookings/BookingDetails'

// import ProtectedRoute from './ProtectedRoute'
// import { ROUTE_PATHS } from './routePaths'

>>>>>>> 706e333 (Update sidebar UI and collapse functionality)
// export default function AppRoutes() {
//   const appPage = (page: ReactNode) => {
//     const pageWithLayout = <DashboardLayout>{page}</DashboardLayout>
//     return import.meta.env.DEV ? pageWithLayout : <ProtectedRoute>{pageWithLayout}</ProtectedRoute>
//   }

//   const usersRedirect = <Navigate to={ROUTE_PATHS.users} replace />

//   return (
//     <BrowserRouter>
//       <Routes>
<<<<<<< HEAD
//         <Route path={ROUTE_PATHS.login} element={<Login />} />
=======
//         {/* Authentication */}
//         <Route path={ROUTE_PATHS.login} element={<Login />} />

//         {/* Default Redirect */}
>>>>>>> 706e333 (Update sidebar UI and collapse functionality)
//         <Route path="/" element={usersRedirect} />
//         <Route path={ROUTE_PATHS.dashboard} element={appPage(<Dashboard />)} />
//         <Route path={ROUTE_PATHS.kyc} element={appPage(<KycVerification />)} />
//         <Route path={ROUTE_PATHS.users} element={appPage(<Users />)} />
//         <Route path="/user" element={usersRedirect} />
<<<<<<< HEAD
//         <Route path="/user-management" element={usersRedirect} />
//         <Route path="*" element={<NotFound />} />

// <Route path="/bookings" element={<Bookings />} />
// <Route path="/bookings/:id" element={<BookingDetails />} />

=======

//         <Route path="/user-management" element={usersRedirect} />
//         <Route path="*" element={<NotFound />} />
>>>>>>> 706e333 (Update sidebar UI and collapse functionality)
//       </Routes>
//     </BrowserRouter>
//   )
// }

<<<<<<< HEAD

=======
>>>>>>> 706e333 (Update sidebar UI and collapse functionality)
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
<<<<<<< HEAD
    const pageWithLayout = (
      <DashboardLayout>{page}</DashboardLayout>
    )

    return import.meta.env.DEV
      ? pageWithLayout
      : <ProtectedRoute>{pageWithLayout}</ProtectedRoute>
=======
    const pageWithLayout = <DashboardLayout>{page}</DashboardLayout>

    return import.meta.env.DEV ? (
      pageWithLayout
    ) : (
      <ProtectedRoute>{pageWithLayout}</ProtectedRoute>
    )
>>>>>>> 706e333 (Update sidebar UI and collapse functionality)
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
<<<<<<< HEAD
        <Route
          path="/"
          element={usersRedirect}
        />
=======
        <Route path="/" element={usersRedirect} />
>>>>>>> 706e333 (Update sidebar UI and collapse functionality)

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

<<<<<<< HEAD
        {/* Customer Management */}
        <Route
          path={ROUTE_PATHS.customers}
          element={appPage(<Customers />)}
        />

=======
>>>>>>> 706e333 (Update sidebar UI and collapse functionality)
        {/* User Management */}
        <Route
          path={ROUTE_PATHS.users}
          element={appPage(<Users />)}
        />

<<<<<<< HEAD
        <Route
          path="/user"
          element={usersRedirect}
        />

        <Route
          path="/user-management"
          element={usersRedirect}
=======
        <Route path="/user" element={usersRedirect} />
        <Route path="/user-management" element={usersRedirect} />

        {/* Customer Management */}
        <Route
          path="/customers"
          element={appPage(<Customers />)}
>>>>>>> 706e333 (Update sidebar UI and collapse functionality)
        />

        {/* Booking Management */}
        <Route
          path="/bookings"
          element={appPage(<Bookings />)}
        />

<<<<<<< HEAD
=======
        {/* Booking Details */}
>>>>>>> 706e333 (Update sidebar UI and collapse functionality)
        <Route
          path="/bookings/:id"
          element={appPage(<BookingDetails />)}
        />

        {/* Not Found */}
<<<<<<< HEAD
        <Route
          path="*"
          element={<NotFound />}
        />
=======
        <Route path="*" element={<NotFound />} />
>>>>>>> 706e333 (Update sidebar UI and collapse functionality)
      </Routes>
    </BrowserRouter>
  )
}
