import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Provider, useSelector } from 'react-redux';
import store from './store';
<<<<<<< HEAD
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';

// Auth pages
import LoginPage from './pages/auth/LoginPage';
import SignupPage from './pages/auth/SignupPage';

// Admin pages
=======
import { homeRoutes } from './utils/homeRoutes';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';

import LoginPage from './pages/auth/LoginPage';
import SignupPage from './pages/auth/SignupPage';

>>>>>>> 3a59eb989138f91c0eefbdc7fa72534d04b5d7cb
import AdminDashboard from './pages/admin/AdminDashboard';
import UsersList from './pages/admin/UsersList';
import UserDetails from './pages/admin/UserDetails';
import AddUser from './pages/admin/AddUser';
import StoresList from './pages/admin/StoresList';
import AddStore from './pages/admin/AddStore';

<<<<<<< HEAD
// User pages
import UserStoreList from './pages/user/UserStoreList';
import ChangePassword from './pages/user/ChangePassword';

// Owner pages
=======
import UserStoreList from './pages/user/UserStoreList';
import ChangePassword from './pages/user/ChangePassword';

>>>>>>> 3a59eb989138f91c0eefbdc7fa72534d04b5d7cb
import OwnerDashboard from './pages/owner/OwnerDashboard';

function AppRoutes() {
  const { isAuthenticated, user } = useSelector((state) => state.auth);

<<<<<<< HEAD
  // Redirect root based on role
  const getHomeRedirect = () => {
    if (!isAuthenticated) return '/login';
    const homeMap = { admin: '/admin', user: '/stores', owner: '/owner' };
    return homeMap[user?.role] || '/login';
  };
=======
  const home = isAuthenticated ? homeRoutes[user?.role] || '/login' : '/login';
>>>>>>> 3a59eb989138f91c0eefbdc7fa72534d04b5d7cb

  return (
    <>
      <Navbar />
      <Routes>
<<<<<<< HEAD
        {/* Public */}
        <Route path="/login" element={isAuthenticated ? <Navigate to={getHomeRedirect()} /> : <LoginPage />} />
        <Route path="/signup" element={isAuthenticated ? <Navigate to={getHomeRedirect()} /> : <SignupPage />} />

        {/* Admin */}
=======
        <Route path="/login" element={isAuthenticated ? <Navigate to={home} /> : <LoginPage />} />
        <Route path="/signup" element={isAuthenticated ? <Navigate to={home} /> : <SignupPage />} />

>>>>>>> 3a59eb989138f91c0eefbdc7fa72534d04b5d7cb
        <Route path="/admin" element={<ProtectedRoute roles={['admin']}><AdminDashboard /></ProtectedRoute>} />
        <Route path="/admin/users" element={<ProtectedRoute roles={['admin']}><UsersList /></ProtectedRoute>} />
        <Route path="/admin/users/add" element={<ProtectedRoute roles={['admin']}><AddUser /></ProtectedRoute>} />
        <Route path="/admin/users/:id" element={<ProtectedRoute roles={['admin']}><UserDetails /></ProtectedRoute>} />
        <Route path="/admin/stores" element={<ProtectedRoute roles={['admin']}><StoresList /></ProtectedRoute>} />
        <Route path="/admin/stores/add" element={<ProtectedRoute roles={['admin']}><AddStore /></ProtectedRoute>} />

<<<<<<< HEAD
        {/* Normal User */}
        <Route path="/stores" element={<ProtectedRoute roles={['user']}><UserStoreList /></ProtectedRoute>} />

        {/* Owner */}
        <Route path="/owner" element={<ProtectedRoute roles={['owner']}><OwnerDashboard /></ProtectedRoute>} />

        {/* Shared (user & owner) */}
        <Route path="/change-password" element={<ProtectedRoute roles={['user', 'owner']}><ChangePassword /></ProtectedRoute>} />

        {/* Catch-all */}
        <Route path="*" element={<Navigate to={getHomeRedirect()} />} />
=======
        <Route path="/stores" element={<ProtectedRoute roles={['user']}><UserStoreList /></ProtectedRoute>} />

        <Route path="/owner" element={<ProtectedRoute roles={['owner']}><OwnerDashboard /></ProtectedRoute>} />

        <Route path="/change-password" element={<ProtectedRoute roles={['user', 'owner']}><ChangePassword /></ProtectedRoute>} />

        <Route path="*" element={<Navigate to={home} />} />
>>>>>>> 3a59eb989138f91c0eefbdc7fa72534d04b5d7cb
      </Routes>
    </>
  );
}

export default function App() {
  return (
    <Provider store={store}>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </Provider>
  );
}
