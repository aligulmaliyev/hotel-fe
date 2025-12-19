import { Outlet, useLocation, useNavigate } from "react-router";
import { AuthProvider } from "./contexts/auth-context";
import { Toaster } from "sonner";
import { useEffect } from "react";

function App() {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const onUnauthorized = () => {
      if (location.pathname !== "/auth/login") {
        navigate("/auth/login", { replace: true });
      }
    };

    const onForbidden = () => {
      if (location.pathname !== "/403") {
        navigate("/403", { replace: true });
      }
    };

    window.addEventListener("auth:unauthorized", onUnauthorized);
    window.addEventListener("auth:forbidden", onForbidden);

    return () => {
      window.removeEventListener("auth:unauthorized", onUnauthorized);
      window.removeEventListener("auth:forbidden", onForbidden);
    };
  }, [navigate, location.pathname]);
  
  return (
    <AuthProvider>
      <Outlet />
      <Toaster />
    </AuthProvider>
  );
}

export default App;
