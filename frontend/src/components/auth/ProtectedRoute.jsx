
import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useAdminAuth } from "../../context/AdminAuthContext";

export default function ProtectedRoute({ children, admin = false }) {
  const customerAuth = useAuth();
  const adminAuth = useAdminAuth();
  const location = useLocation();

  const user = admin ? adminAuth.admin : customerAuth.user;
  const loading = admin ? adminAuth.loading : customerAuth.loading;

  if (loading) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 text-muted">
        Loading...
      </div>
    );
  }

  if (!user) {
    return (
      <Navigate
        to={admin ? "/admin/login" : "/login"}
        replace
        state={{ from: location }}
      />
    );
  }

  if (admin && user.role !== "admin") {
    return <Navigate to="/admin/login" replace />;
  }

  return children;
}
