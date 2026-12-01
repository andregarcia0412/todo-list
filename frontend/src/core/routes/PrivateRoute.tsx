import { Navigate, Outlet, useLocation } from "react-router-dom";
import { FullScreenLoader } from "../../shared/components/FullScreenLoader";
import { useAuth } from "../hooks/useAuth";

export const PrivateRoute = () => {
  const { status } = useAuth();
  const location = useLocation();

  if (status === "loading") {
    return <FullScreenLoader />;
  }

  if (status === "unauthenticated") {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  return <Outlet />;
};
