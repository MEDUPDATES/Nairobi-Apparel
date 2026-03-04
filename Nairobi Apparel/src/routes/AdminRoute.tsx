import { Navigate, Outlet } from "react-router-dom";
import { useSelector } from "react-redux";
import { RootState } from "../store";

interface AuthSlice {
  user: { role: string } | null;
  isAuthenticated: boolean;
}

export default function AdminRoute() {
  const { user, isAuthenticated } = useSelector(
    (state: RootState) => state.auth
  ) as AuthSlice;

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (user?.role !== "admin") {
    return <Navigate to="/" replace />;
    // or: return <Navigate to="/unauthorized" replace />;
  }

  return <Outlet />;
}