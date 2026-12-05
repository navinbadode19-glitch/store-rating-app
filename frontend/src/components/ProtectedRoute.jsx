import { useSelector } from 'react-redux';
import { Navigate } from 'react-router-dom';

/**
 * Wraps a route so only authenticated users with the correct role(s) can access it.
 * @param {Object} props
 * @param {React.ReactNode} props.children
 * @param {string[]} props.roles - Allowed roles
 */
export default function ProtectedRoute({ children, roles }) {
  const { isAuthenticated, user } = useSelector((state) => state.auth);

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (roles && !roles.includes(user?.role)) {
    // Redirect to their correct home
    const homeMap = { admin: '/admin', user: '/stores', owner: '/owner' };
    return <Navigate to={homeMap[user?.role] || '/login'} replace />;
  }

  return children;
}
