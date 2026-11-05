import type { ReactNode } from "react";
import { Navigate } from "react-router-dom";
import { useAuthContext } from "../context/AuthContext";

export default function ProtectedRoute({ children }: { children: ReactNode }) {
  const { isAdminAuthenticated } = useAuthContext();
  return isAdminAuthenticated ? <>{children}</> : <Navigate to="/login" replace />;
}
