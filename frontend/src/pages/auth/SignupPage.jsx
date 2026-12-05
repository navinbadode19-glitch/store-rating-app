import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../../api/axios';
import { validateForm } from '../../utils/validation';
import './Auth.css';

export default function SignupPage() {
  const [form, setForm] = useState({ name: '', email: '', password: '', address: '' });
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setApiError('');
<<<<<<< HEAD
    // Clear field error on change
=======
>>>>>>> 3a59eb989138f91c0eefbdc7fa72534d04b5d7cb
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: '' });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationErrors = validateForm(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setLoading(true);
    setApiError('');

    try {
      await api.post('/auth/register', form);
      setSuccess(true);
      setTimeout(() => navigate('/login'), 2000);
    } catch (err) {
<<<<<<< HEAD
      const msg = err.response?.data?.message || 'Registration failed';
      const fieldErrors = err.response?.data?.errors;
      if (fieldErrors) {
        setApiError(fieldErrors.join(', '));
      } else {
        setApiError(msg);
      }
=======
      const fieldErrors = err.response?.data?.errors;
      setApiError(fieldErrors ? fieldErrors.join(', ') : err.response?.data?.message || 'Registration failed');
>>>>>>> 3a59eb989138f91c0eefbdc7fa72534d04b5d7cb
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="auth-page">
        <div className="auth-container">
          <div className="auth-header">
            <span className="auth-logo success-logo">✓</span>
            <h1>Account Created!</h1>
            <p>Redirecting to login…</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="auth-page">
      <div className="auth-container">
        <div className="auth-header">
          <span className="auth-logo">★</span>
          <h1>Create Account</h1>
          <p>Join StoreRate today</p>
        </div>

        <form onSubmit={handleSubmit} className="auth-form" id="signup-form">
          {apiError && <div className="auth-error" id="signup-error">{apiError}</div>}

          <div className="form-group">
            <label htmlFor="name">Full Name</label>
            <input
              type="text"
              id="name"
              name="name"
              value={form.name}
              onChange={handleChange}
<<<<<<< HEAD
              placeholder="Enter your full name (max 60 chars)"
=======
              placeholder="Enter your full name (20-60 chars)"
>>>>>>> 3a59eb989138f91c0eefbdc7fa72534d04b5d7cb
              required
              autoFocus
            />
            {errors.name && <span className="field-error">{errors.name}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="you@example.com"
              required
            />
            {errors.email && <span className="field-error">{errors.email}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="8-16 chars, 1 uppercase, 1 special"
              required
            />
            {errors.password && <span className="field-error">{errors.password}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="address">Address <span className="optional">(optional)</span></label>
            <input
              type="text"
              id="address"
              name="address"
              value={form.address}
              onChange={handleChange}
              placeholder="Your address (max 400 chars)"
            />
            {errors.address && <span className="field-error">{errors.address}</span>}
          </div>

          <button type="submit" className="btn-primary" disabled={loading} id="btn-signup">
            {loading ? 'Creating…' : 'Create Account'}
          </button>
        </form>

        <div className="auth-footer">
          <p>Already have an account? <Link to="/login">Sign in</Link></p>
        </div>
      </div>
    </div>
  );
}
