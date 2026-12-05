import { useSelector } from 'react-redux';
import { Navigate } from 'react-router-dom';
<<<<<<< HEAD

/**
 * Wraps a route so only authenticated users with the correct role(s) can access it.
 * @param {Object} props
 * @param {React.ReactNode} props.children
 * @param {string[]} props.roles - Allowed roles
 */
=======
import { homeRoutes } from '../utils/homeRoutes';

>>>>>>> 3a59eb989138f91c0eefbdc7fa72534d04b5d7cb
export default function ProtectedRoute({ children, roles }) {
  const { isAuthenticated, user } = useSelector((state) => state.auth);

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (roles && !roles.includes(user?.role)) {
<<<<<<< HEAD
    // Redirect to their correct home
    const homeMap = { admin: '/admin', user: '/stores', owner: '/owner' };
    return <Navigate to={homeMap[user?.role] || '/login'} replace />;
=======
    return <Navigate to={homeRoutes[user?.role] || '/login'} replace />;
>>>>>>> 3a59eb989138f91c0eefbdc7fa72534d04b5d7cb
  }

  return children;
}
