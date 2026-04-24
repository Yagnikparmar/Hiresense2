import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { loginUser, googleLogin, clearError } from '../../redux/slices/authSlice';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';
import GoogleLoginButton from '../../components/GoogleLoginButton';
import './Auth.css';

const Login = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [googleError, setGoogleError] = useState(null);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error, isAuthenticated, user } = useSelector((state) => state.auth);

  useEffect(() => {
    dispatch(clearError());
    setGoogleError(null);
    
    if (isAuthenticated && user) {
      const redirectUrl = user.profileCompleted ? '/jobs' : '/dashboard';
      console.log(`🔐 Login successful! Redirecting to ${redirectUrl}`);
      navigate(redirectUrl, { replace: true });
    }
  }, [isAuthenticated, user, navigate, dispatch]);

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ 
      ...prev, 
      [id]: value 
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(loginUser(formData));
  };

  const handleGoogleLogin = (userData) => {
    dispatch(googleLogin(userData));
  };

  const handleGoogleError = (error) => {
    console.error('Google login error:', error);
    setGoogleError(error.message || 'Google sign-in failed');
  };

  return (
    <div className="auth-page-container">
      <div className="auth-card">
        <div className="auth-card-header">
          <h2>Welcome Back</h2>
          <p>Login to your HireSense account</p>
        </div>
        
        <div className="auth-card-content">
          {(error || googleError) && <div className="auth-error">{googleError || error}</div>}
          
          <form onSubmit={handleSubmit}>
            <div className="auth-form-group">
              <Input
                id="email"
                type="email"
                label="Email Address"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
            
            <div className="auth-form-group">
              <Input
                id="password"
                type="password"
                label="Password"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </div>
            
            <div className="auth-options">
              <Link to="/forgot-password" className="auth-forgot-link">
                Forgot password?
              </Link>
            </div>
            
            <Button type="submit" variant="primary" size="lg" fullWidth disabled={loading}>
              {loading ? 'Logging in...' : 'Sign In'}
            </Button>
          </form>
          
          <div className="auth-divider">OR</div>
          
          <GoogleLoginButton 
            onSuccess={handleGoogleLogin} 
            onError={handleGoogleError} 
            text="Continue with Google" 
          />

          <div className="auth-footer">
            Don't have an account? 
            <Link to="/signup" className="auth-footer-link">Register here</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;