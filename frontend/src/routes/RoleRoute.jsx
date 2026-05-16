import { Navigate } from "react-router-dom";

export default function RoleRoute({ allow, children }) {
  const role = localStorage.getItem("role");

  if (!allow.includes(role)) {
    return <Navigate to="/admin/dashboard" />;
  }

  return children;
}
