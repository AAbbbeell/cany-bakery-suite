import { useAuth } from "@/store/auth";
import { useNavigate } from "@tanstack/react-router";
import { useEffect } from "react";

/**
 * Hook to protect routes that require authentication.
 * Redirects to login if user is not authenticated.
 */
export function useProtectedRoute(requiredRole?: "admin" | "customer") {
  const navigate = useNavigate();
  const { user, loading, isAuthenticated } = useAuth();

  useEffect(() => {
    // Don't check while loading
    if (loading) return;

    // Redirect to login if not authenticated
    if (!isAuthenticated || !user) {
      navigate({ to: "/login", replace: true });
      return;
    }

    // Check for admin role if required
    if (requiredRole === "admin") {
      const userRole = user.user_metadata?.['role'] || "customer";
      if (userRole !== "admin") {
        navigate({ to: "/", replace: true });
      }
    }
  }, [isAuthenticated, user, loading, navigate, requiredRole]);

  return { user, loading, isAuthenticated };
}
