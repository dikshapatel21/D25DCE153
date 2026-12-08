
import { useContext } from "react";
import { Navigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

function ProtectedRoute({ children, requiredRole }) {
  const { token, role } = useContext(AuthContext);

  // If user is not logged in
  if (!token) {
    return <Navigate to="/" replace />;
  }

  // If user has the wrong role
  if (requiredRole && role !== requiredRole) {
    return <Navigate to="/my-parcels" replace />;
  }

  return children;
}

export default ProtectedRoute;
