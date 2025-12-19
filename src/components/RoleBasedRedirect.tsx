import { Navigate } from "react-router";
import { useAuth } from "@/contexts/auth-context";
import { UserRole } from "@/common/enums/UserRole";
import { getDecodedToken } from "@/utils/getDecodedToken";

export function RoleBasedRedirect() {
  const { user, isLoading } = useAuth();
  const decoded = getDecodedToken();

  if (isLoading) {
    return null; // loading spinner olar
  }
  // rolları haradan varsa ordan götür
  const roles = user?.roles ?? decoded?.roles ?? [];

  if (roles.includes(UserRole.ADMIN)) {
    return <Navigate to="/dashboard" replace />;
  }

  if (roles.includes(UserRole.RECEPTIONIST)) {
    return <Navigate to="/rooms" replace />;
  }

  if (roles.includes(UserRole.WAITER)) {
    return <Navigate to="/orders" replace />;
  }

  return <Navigate to="/403" replace />;
}
