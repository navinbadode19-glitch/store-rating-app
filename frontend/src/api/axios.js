import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  headers: { 'Content-Type': 'application/json' },
});

<<<<<<< HEAD
// Attach JWT to every request
=======
>>>>>>> 3a59eb989138f91c0eefbdc7fa72534d04b5d7cb
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

<<<<<<< HEAD
// Handle 401 globally
=======
// expired or invalid token: clear the session and go back to login
>>>>>>> 3a59eb989138f91c0eefbdc7fa72534d04b5d7cb
api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(err);
  }
);

export default api;
