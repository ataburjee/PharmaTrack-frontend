// src/routes/PrivateRoute.jsx
import { Navigate } from "react-router-dom";
import { useAuth } from "../store/AuthStore";

export default function PrivateRoute({ children }) {
  const { isAuthenticatedUser } = useAuth();

  // If not authenticated, redirect to landing page
  if (!isAuthenticatedUser()) {
    return <Navigate to="/landing-page" replace />;
  }
  // If authenticated, allow access
  return children;
}
