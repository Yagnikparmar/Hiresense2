import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { loginUser, googleLogin, clearError } from '../../redux/slices/authSlice';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';
import GoogleLoginButton from '../../components/GoogleLoginButton';
import { FaEye, FaEyeSlash } from "react-icons/fa";
import './Auth.css';

const AdminLogin = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [adminError, setAdminError] = useState(null);
  const [googleError, setGoogleError] = useState(null);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error, isAuthenticated, user } = useSelector((state) => state.auth);
  const [showPassword, setShowPassword] = useState(false);

  // useEffect(() => {
  //   dispatch(clearError());
  //   setAdminError(null);
  //   setGoogleError(null);
    
  //   if (isAuthenticated && user) {
  //     // Check if user has admin role
  //     if (user?.role === 'admin') {
  //       console.log('🔐 Admin login successful! Redirecting to admin dashboard');
  //       navigate('/admin', { replace: true });
  //     } else {
  //       // If user is authenticated but not admin, show error
  //       setAdminError('You do not have admin access. Please use an admin account.');
  //       // Optionally logout the user
  //       localStorage.removeItem('token');
  //       localStorage.removeItem('user');
  //     }
  //   }
  // }, [isAuthenticated, user, navigate, dispatch]);

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ 
      ...prev, 
      [id]: value 
    }));
  };
    
  const handleSubmit = async (e) => {
    e.preventDefault();

    const res = await dispatch(loginUser(formData));

    if (res.meta.requestStatus === "fulfilled") {
      const role = res.payload.user.role;

      if (role === "admin") {
        navigate("/admin", { replace: true });
      } else {
        setAdminError("You do not have admin access.");
      }
    }
  };
  const handleGoogleLogin = (userData) => {
    dispatch(googleLogin({ ...userData, adminLogin: true }));
  };

  const handleGoogleError = (error) => {
    console.error('Google login error:', error);
    setGoogleError(error.message || 'Google sign-in failed');
  };

  return (
    <div className="auth-page-container">
      <div className="auth-card">
        <div className="auth-card-header">
          <h2>Admin Portal</h2>
          <p>Login to HireSense Admin Dashboard</p>
        </div>
        
        <div className="auth-card-content">
          {(error || adminError || googleError) && (
            <div className="auth-error">
              {adminError || googleError || error}
            </div>
          )}
          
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
            
       
            <div style={{ position: "relative" }}>
              <Input
                id="password"
                type={showPassword ? "text" : "password"}
                label="Password"
                value={formData.password}
                onChange={handleChange}
                required
              />

              <span
                onClick={() => setShowPassword(!showPassword)}
                style={{
                  position: "absolute",
                  right: "10px",
                  top: "38px",
                  cursor: "pointer"
                }}
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </span>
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

        </div>
      </div>
    </div>
  );
};

export default AdminLogin;
