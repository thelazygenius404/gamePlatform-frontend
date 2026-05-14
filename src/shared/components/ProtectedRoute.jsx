import { Navigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth.js";

/**
 * ProtectedRoute — protège une route selon l'authentification,
 * l'abonnement premium, ou le rôle administrateur.
 *
 * @param {boolean} requirePremium - si true, redirige vers /pricing
 * @param {string}  requiredRole   - rôle nécessaire (ex: "ADMIN")
 */
export default function ProtectedRoute({
  children,
  requirePremium = false,
  requiredRole = null,
}) {
  const { isLoggedIn, isPremium, user } = useAuth();

  if (!isLoggedIn) return <Navigate to="/login" replace />;
  if (requirePremium && !isPremium) return <Navigate to="/pricing" replace />;
  if (requiredRole && user?.role !== requiredRole) {
    return <Navigate to="/" replace />;
  }

  return children;
}