import { Navigate, useLocation } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';

export default function RequireAuth({ children }) {
  const location = useLocation();
  const expiresAtUtc = useAuthStore((state) => state.expiresAtUtc);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const logout = useAuthStore((state) => state.logout);

  if (isAuthenticated && expiresAtUtc) {
    const expiresAt = new Date(expiresAtUtc).getTime();
    if (!Number.isNaN(expiresAt) && Date.now() >= expiresAt) {
      logout();
      return <Navigate to="/admin/login" replace state={{ from: location.pathname }} />;
    }
  }

  if (!isAuthenticated) {
    return <Navigate to="/admin/login" replace state={{ from: location.pathname }} />;
  }

  return children;
}
