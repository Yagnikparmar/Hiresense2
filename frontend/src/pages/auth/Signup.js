import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { registerUser, googleLogin, clearError } from '../../redux/slices/authSlice';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';
import GoogleLoginButton from '../../components/GoogleLoginButton';
import { FaEye, FaEyeSlash } from "react-icons/fa";
import './Auth.css';

const Signup = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: ''
  });
  
  const [validationError, setValidationError] = useState('');
  const [googleError, setGoogleError] = useState(null);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error, isAuthenticated, user } = useSelector((state) => state.auth);

  useEffect(() => {
    dispatch(clearError());
      
    // Redirect after successful signup based on profile completion
    if (isAuthenticated && user) {
      // For new signups, usually need profile completion
      const redirectUrl = user.profileCompleted ? '/dashboard' : '/dashboard';
      console.log(`✅ Signup successful! Redirecting to ${redirectUrl}`);
      navigate(redirectUrl, { replace: true });
    }
  }, [isAuthenticated, user, navigate, dispatch]);

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
    setValidationError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Check if all required fields are filled
    if (!formData.name || !formData.email || !formData.phone || !formData.password || !formData.confirmPassword) {
      setValidationError("Please fill in all required fields.");
      return;
    }
    
    if (formData.password !== formData.confirmPassword) {
      setValidationError("Passwords do not match!");
      return;
    }
    
    const { confirmPassword, ...dataToSend } = formData;
    dispatch(registerUser({ ...dataToSend, role: 'candidate' }));
  };

  const handleGoogleLogin = async (userData) => {
    const result = await dispatch(googleLogin(userData));
    
    if (googleLogin.fulfilled.match(result)) {
      navigate("/dashboard");
    }
  };

  const handleGoogleError = (error) => {
    console.error('Google login error:', error);
    setGoogleError(error.message || 'Google sign-in failed');
  };

  return (
    <div className="auth-page-container">
      <div className="auth-card" style={{ maxWidth: '500px' }}>
        <div className="auth-card-header">
          <h2>Create Account</h2>
          <p>Join HireSense today to find your next opportunity</p>
        </div>
        
        <div className="auth-card-content">
          {(error || validationError || googleError) && (
            <div className="auth-error">{googleError || error || validationError}</div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-2 gap-2">
              <div className="auth-form-group">
                <Input id="name" type="text" label="Full Name" placeholder="" value={formData.name} onChange={handleChange} required />
              </div>
              <div className="auth-form-group">
                <Input id="phone" type="tel" label="Phone Number" placeholder="" value={formData.phone} onChange={handleChange} required />
              </div>
            </div>

            <div className="auth-form-group">
              <Input id="email" type="email" label="Email Address" placeholder="" value={formData.email} onChange={handleChange} required />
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

              <span onClick={() => setShowPassword(!showPassword)}
                style={{ position: "absolute", right: "10px", top: "38px", cursor: "pointer" }}>
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </span>
            </div>

            <div style={{ position: "relative" }}>
              <Input
                id="confirmPassword"
                type={showConfirmPassword ? "text" : "password"}
                label="Confirm Password"
                value={formData.confirmPassword}
                onChange={handleChange}
                required
              />

              <span
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                style={{
                  position: "absolute",
                  right: "10px",
                  top: "38px",
                  cursor: "pointer"
                }}
              >
                  {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
              </span>
            </div>            
            <Button type="submit" variant="primary" size="lg" fullWidth disabled={loading}>
              {loading ? 'Creating Account...' : 'Sign Up'}
            </Button>
          </form>
          
          <div className="auth-divider">OR</div>
          
          <div style={{ marginBottom: '1rem' }}>
            <GoogleLoginButton onSuccess={handleGoogleLogin} onError={handleGoogleError} text="Sign up with Google" />
          </div>

          <div className="auth-footer">
            Already have an account? 
            <Link to="/login" className="auth-footer-link">Sign In</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Signup;