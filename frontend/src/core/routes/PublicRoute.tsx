import { Navigate, Outlet, useLocation, type Location } from "react-router-dom";
import { FullScreenLoader } from "../../shared/components/FullScreenLoader";
import { useAuth } from "../hooks/useAuth";

type RedirectState = { from?: Location } | null;

export const PublicRoute = () => {
  const { status } = useAuth();
  const location = useLocation();

  if (status === "loading") {
    return <FullScreenLoader />;
  }

  if (status === "authenticated") {
    const from = (location.state as RedirectState)?.from;
    return <Navigate to={from ?? "/"} replace />;
  }

  return <Outlet />;
};
