import React, { useState } from 'react';
import './Auth.css';

interface AuthProps {
  onSuccess?: () => void;
}

const Auth: React.FC<AuthProps> = ({ onSuccess }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error when user types
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    if (!isLogin) {
      if (!formData.name) {
        newErrors.name = 'Full name is required';
      } else if (formData.name.length < 2) {
        newErrors.name = 'Name must be at least 2 characters';
      }

      if (formData.password !== formData.confirmPassword) {
        newErrors.confirmPassword = 'Passwords do not match';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      console.log(isLogin ? 'Logging in...' : 'Registering...', formData);
      alert(isLogin ? 'Login Successful!' : 'Registration Successful!');
      if (onSuccess) onSuccess();
    }
  };

  const toggleMode = (mode: 'login' | 'register') => {
    setIsLogin(mode === 'login');
    setErrors({});
    setFormData({ name: '', email: '', password: '', confirmPassword: '' });
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-header">
          <div 
            className="tab-indicator" 
            style={{ transform: `translateX(${isLogin ? '0%' : '100%'})` }} 
          />
          <div 
            className={`auth-tab ${isLogin ? 'active' : ''}`} 
            onClick={() => toggleMode('login')}
          >
            Login
          </div>
          <div 
            className={`auth-tab ${!isLogin ? 'active' : ''}`} 
            onClick={() => toggleMode('register')}
          >
            Register
          </div>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          {!isLogin && (
            <div className={`input-group ${errors.name ? 'error' : ''}`}>
              <input
                type="text"
                name="name"
                id="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder=" "
              />
              <label htmlFor="name">Full Name</label>
              {errors.name && <div className="error-message">{errors.name}</div>}
            </div>
          )}

          <div className={`input-group ${errors.email ? 'error' : ''}`}>
            <input
              type="text"
              name="email"
              id="email"
              value={formData.email}
              onChange={handleInputChange}
              placeholder=" "
            />
            <label htmlFor="email">Email Address</label>
            {errors.email && <div className="error-message">{errors.email}</div>}
          </div>

          <div className={`input-group ${errors.password ? 'error' : ''}`}>
            <input
              type="password"
              name="password"
              id="password"
              value={formData.password}
              onChange={handleInputChange}
              placeholder=" "
            />
            <label htmlFor="password">Password</label>
            {errors.password && <div className="error-message">{errors.password}</div>}
          </div>

          {!isLogin && (
            <div className={`input-group ${errors.confirmPassword ? 'error' : ''}`}>
              <input
                type="password"
                name="confirmPassword"
                id="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleInputChange}
                placeholder=" "
              />
              <label htmlFor="confirmPassword">Confirm Password</label>
              {errors.confirmPassword && <div className="error-message">{errors.confirmPassword}</div>}
            </div>
          )}

          <button type="submit" className="submit-btn">
            {isLogin ? 'Login' : 'Create Account'}
          </button>
        </form>

        {isLogin && (
          <div style={{ textAlign: 'center', marginTop: '15px' }}>
            <a href="#" style={{ color: 'rgba(255,255,255,0.7)', fontSize: '14px', textDecoration: 'none' }}>
              Forgot password?
            </a>
          </div>
        )}

        <div className="social-auth">
          <p>Or continue with</p>
          <div className="social-icons">
            <div className="social-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2C6.477 2 2 6.477 2 12c0 4.418 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.161 22 16.416 22 12c0-5.523-4.477-10-10-10z"/></svg>
            </div>
            <div className="social-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21.54 6.498c.02.164.039.328.039.493 0 5.044-3.84 10.858-10.858 10.858A10.79 10.79 0 015 16.14a7.65 7.65 0 00.898.051 7.646 7.646 0 004.739-1.633 3.82 3.82 0 01-3.565-2.651c.238.045.48.069.728.069.355 0 .7-.047 1.028-.135A3.819 3.819 0 015.767 8.16v-.048a3.806 3.806 0 001.727.477 3.817 3.817 0 01-1.182-5.097 10.835 10.835 0 007.868 3.99 3.818 3.818 0 016.495-3.475 7.625 7.625 0 002.423-.926 3.827 3.827 0 01-1.677 2.11 7.603 7.603 0 002.193-.601 7.747 7.747 0 01-1.905 1.979z"/></svg>
            </div>
            <div className="social-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Auth;
