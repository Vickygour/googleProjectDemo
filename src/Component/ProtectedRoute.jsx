import { Navigate, Outlet } from 'react-router-dom';
import { getUser } from '../../utils/api'; 

const ProtectedRoute = ({ requiredRole = 'admin', children }) => {
  const user = getUser();

  // Check if user exists and has correct role
  if (!user || user.role !== requiredRole) {
    return <Navigate to="/admin/login" replace />;
  }

  // Render children or nested routes
  return children ? children : <Outlet />;
};

export default ProtectedRoute;
