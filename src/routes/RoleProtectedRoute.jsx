import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function RoleProtectedRoute({ allowedRoles, children }) {
  const { user, profile, loading } = useAuth();

  if (loading) return <div className="container">Checking access...</div>;
  if (!user) return <Navigate to="/" replace />;

  return allowedRoles.includes(profile?.role)
    ? children
    : <Navigate to="/" replace />;
}
