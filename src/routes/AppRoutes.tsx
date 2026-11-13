import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import DashboardLayout from "../components/layout/DashboardLayout";
import Dashboard from "../pages/Dashboard/Dashboard";
import Login from "../pages/Auth/Login";
import Helpers from "../pages/Helpers/Helpers";

import KycVerification from "../pages/Helpers/KycVerification";

import Categories from "../pages/Categories/Categories";
import Bookings from "../pages/Bookings/Bookings";
import Disputes from "../pages/Disputes/Disputes";
import Payments from "../pages/Payments/Payments";
import Reports from "../pages/Reports/Reports";
import NotFound from "../pages/NotFound/NotFound";
import ProtectedRoute from "./ProtectedRoute";

export default function AppRoutes() {
  return <BrowserRouter><Routes>
    <Route path="/login" element={<Login />} />
    <Route path="/dashboard" element={<DashboardLayout><Dashboard /></DashboardLayout>} />
    <Route path="/dashboard-preview" element={<Navigate to="/dashboard" replace />} />

    <Route path="/" element={<ProtectedRoute><DashboardLayout><Dashboard /></DashboardLayout></ProtectedRoute>} />
    <Route path="/helpers" element={<ProtectedRoute><DashboardLayout><Helpers /></DashboardLayout></ProtectedRoute>} />


<Route
  path="/kyc"
  element={
    <DashboardLayout>
      <KycVerification />
    </DashboardLayout>
  }
/>

    
    <Route path="/categories" element={<ProtectedRoute><DashboardLayout><Categories /></DashboardLayout></ProtectedRoute>} />
    <Route path="/bookings" element={<ProtectedRoute><DashboardLayout><Bookings /></DashboardLayout></ProtectedRoute>} />
    <Route path="/disputes" element={<ProtectedRoute><DashboardLayout><Disputes /></DashboardLayout></ProtectedRoute>} />
    <Route path="/payments" element={<ProtectedRoute><DashboardLayout><Payments /></DashboardLayout></ProtectedRoute>} />
    <Route path="/reports" element={<ProtectedRoute><DashboardLayout><Reports /></DashboardLayout></ProtectedRoute>} />
    <Route path="*" element={<NotFound />} />
  </Routes></BrowserRouter>;
}




