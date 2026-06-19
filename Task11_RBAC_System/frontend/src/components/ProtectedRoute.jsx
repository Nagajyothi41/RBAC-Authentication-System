import { Navigate } from "react-router-dom";

function ProtectedRoute({
  children,
  allowedRoles,
}) {
  const role =
    localStorage.getItem("role_id");

  if (!role) {
    return <Navigate to="/" />;
  }

  if (
    allowedRoles &&
    !allowedRoles.includes(role)
  ) {
    return <Navigate to="/access-denied" />;
  }

  return children;
}

export default ProtectedRoute;