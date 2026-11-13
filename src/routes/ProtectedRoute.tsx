// import type { ReactNode } from "react";
// import { Navigate } from "react-router-dom";

// export default function ProtectedRoute({
//   children,
// }: {
//   children: ReactNode;
// }) {
//   const token = localStorage.getItem("accessToken");

//   return token ? <>{children}</> : <Navigate to="/login" replace />;
// }


import type { ReactNode } from "react";
import { Navigate } from "react-router-dom";

export default function ProtectedRoute({
  children,
}: {
  children: ReactNode;
}) {
  const token = localStorage.getItem("accessToken");

  return token ? <>{children}</> : <Navigate to="/login" replace />;
}