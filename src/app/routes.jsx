import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import AppShell from "../components/layout/AppShell";

export function PrivateRoute() {
  const { isAuthed } = useAuth();
  if (!isAuthed) return <Navigate to="/login" replace />;
  return (
    <AppShell>
      <Outlet />
    </AppShell>
  );
}

export function PublicOnlyRoute() {
  const { isAuthed } = useAuth();
  if (isAuthed) return <Navigate to="/app" replace />;
  return <Outlet />;
}
