import { Navigate } from 'react-router-dom';
import { useUser } from '../../contexts/UserContext';

export const PrivateRoute = ({ children, role }) => {
  const { user, loading } = useUser();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-600" />
      </div>
    );
  }

  if (!user) return <Navigate to="/login" replace />;

  if (role && user.role !== role)
    return <Navigate to="/dashboard" replace />;

  return children;
};
