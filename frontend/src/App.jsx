import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Provider, useSelector } from 'react-redux';
import store from './store';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';

// Auth pages
import LoginPage from './pages/auth/LoginPage';
import SignupPage from './pages/auth/SignupPage';

// Admin pages
import AdminDashboard from './pages/admin/AdminDashboard';
import UsersList from './pages/admin/UsersList';
import UserDetails from './pages/admin/UserDetails';
import AddUser from './pages/admin/AddUser';
import StoresList from './pages/admin/StoresList';
import AddStore from './pages/admin/AddStore';

// User pages
import UserStoreList from './pages/user/UserStoreList';
import ChangePassword from './pages/user/ChangePassword';

// Owner pages
import OwnerDashboard from './pages/owner/OwnerDashboard';

function AppRoutes() {
  const { isAuthenticated, user } = useSelector((state) => state.auth);

  // Redirect root based on role
  const getHomeRedirect = () => {
    if (!isAuthenticated) return '/login';
    const homeMap = { admin: '/admin', user: '/stores', owner: '/owner' };
    return homeMap[user?.role] || '/login';
  };

  return (
    <>
      <Navbar />
      <Routes>
        {/* Public */}
        <Route path="/login" element={isAuthenticated ? <Navigate to={getHomeRedirect()} /> : <LoginPage />} />
        <Route path="/signup" element={isAuthenticated ? <Navigate to={getHomeRedirect()} /> : <SignupPage />} />

        {/* Admin */}
        <Route path="/admin" element={<ProtectedRoute roles={['admin']}><AdminDashboard /></ProtectedRoute>} />
        <Route path="/admin/users" element={<ProtectedRoute roles={['admin']}><UsersList /></ProtectedRoute>} />
        <Route path="/admin/users/add" element={<ProtectedRoute roles={['admin']}><AddUser /></ProtectedRoute>} />
        <Route path="/admin/users/:id" element={<ProtectedRoute roles={['admin']}><UserDetails /></ProtectedRoute>} />
        <Route path="/admin/stores" element={<ProtectedRoute roles={['admin']}><StoresList /></ProtectedRoute>} />
        <Route path="/admin/stores/add" element={<ProtectedRoute roles={['admin']}><AddStore /></ProtectedRoute>} />

        {/* Normal User */}
        <Route path="/stores" element={<ProtectedRoute roles={['user']}><UserStoreList /></ProtectedRoute>} />

        {/* Owner */}
        <Route path="/owner" element={<ProtectedRoute roles={['owner']}><OwnerDashboard /></ProtectedRoute>} />

        {/* Shared (user & owner) */}
        <Route path="/change-password" element={<ProtectedRoute roles={['user', 'owner']}><ChangePassword /></ProtectedRoute>} />

        {/* Catch-all */}
        <Route path="*" element={<Navigate to={getHomeRedirect()} />} />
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
