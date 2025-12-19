import type { UserRole } from "@/common/enums/UserRole";
import { useAuth } from "@/contexts/auth-context";
import { getDecodedToken } from "@/utils/getDecodedToken";
import { Navigate } from "react-router";

export function ProtectedRoute({ allowedRoles, children }: {
  allowedRoles: UserRole[];
  children: React.ReactNode;
}) {
  const { user, isLoading } = useAuth();
  const decoded = getDecodedToken();

  if (isLoading) return null;

  if (!user && !decoded) {
    return <Navigate to="/auth/login" replace />;
  }

  const roles = (user?.roles ?? decoded?.roles ?? []).map(
    r => r.toUpperCase() as UserRole
  );

  const hasAccess = allowedRoles.some(ar =>
    roles.includes(ar)
  );
  if (!hasAccess) {
    return <Navigate to="/403" replace />;
  }

  return children;
}
