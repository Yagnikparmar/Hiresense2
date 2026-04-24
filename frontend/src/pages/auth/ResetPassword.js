import React, { useState, useEffect } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';
import './Auth.css';

const ResetPassword = () => {
  const { token } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ 
    email: '', 
    password: '', 
    confirmPassword: '' 
  });
  const [resetUrl, setResetUrl] = useState('');
  const [status, setStatus] = useState({ loading: false, success: false, error: null });

  const isResetForm = !!token;

  useEffect(() => {
    if (status.success) {
      const timer = setTimeout(() => {
        navigate('/login');
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [status.success, navigate]);

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
  };

  const handleForgotPassword = async (e) => {
    e.preventDefault();
    setStatus({ loading: true, success: false, error: null });
    
    try {
      const res = await fetch('http://localhost:5000/api/auth/forgot-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: formData.email,
        })
      });
      const data = await res.json();
      
      if (res.ok) {
        setStatus({ loading: false, success: true, error: null });
        setResetUrl(data.resetUrl);
      } else {
        setStatus({ loading: false, success: false, error: data.message });
      }
    } catch (error) {
      console.error(error);
      setStatus({ loading: false, success: false, error: 'Error sending reset link. Please try again.' });
    }
  };

  const handleResetPassword = async (e) => {
    e.preventDefault();
    
    if (formData.password !== formData.confirmPassword) {
      setStatus({ loading: false, success: false, error: 'Passwords do not match' });
      return;
    }

    if (formData.password.length < 6) {
      setStatus({ loading: false, success: false, error: 'Password must be at least 6 characters' });
      return;
    }

    setStatus({ loading: true, success: false, error: null });
    
    try {
      const res = await fetch(`http://localhost:5000/api/auth/reset-password/${token}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          password: formData.password,
          confirmPassword: formData.confirmPassword
        })      
      });
      const data = await res.json();
      
      if (res.ok) {
        setStatus({ loading: false, success: true, error: null });
      } else {
        setStatus({ loading: false, success: false, error: data.message });
      }
    } catch (error) {
      console.error(error);
      setStatus({ loading: false, success: false, error: 'Error resetting password. Please try again.' });
    }
  };

  if (isResetForm) {
    return (
      <div className="auth-page-container">
        <div className="auth-card">
          <div className="auth-card-header">
            <h2>Reset Your Password</h2>
            <p>Enter your new password below</p>
          </div>
          
          <div className="auth-card-content">
            {status.error && <div className="auth-error">{status.error}</div>}
            
            {status.success ? (
              <div className="text-center">
                <div style={{ color: 'var(--color-success)', marginBottom: '1rem', fontWeight: '500' }}>
                  ✓ Password reset successful! Redirecting to login...
                </div>
                <Link to="/login">
                  <Button variant="primary" fullWidth>Go to Login</Button>
                </Link>
              </div>
            ) : (
              <form onSubmit={handleResetPassword}>
                <div className="auth-form-group">
                  <Input
                    id="password"
                    type="password"
                    label="New Password"
                    placeholder="Enter new password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                  />
                </div>
                
                <div className="auth-form-group">
                  <Input
                    id="confirmPassword"
                    type="password"
                    label="Confirm New Password"
                    placeholder="Confirm new password"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    required
                  />
                </div>
                
                <Button type="submit" variant="primary" size="lg" fullWidth disabled={status.loading}>
                  {status.loading ? 'Resetting Password...' : 'Reset Password'}
                </Button>
              </form>
            )}

            <div className="auth-footer">
              Remember your password? 
              <Link to="/login" className="auth-footer-link">Back to Login</Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="auth-page-container">
      <div className="auth-card">
        <div className="auth-card-header">
          <h2>Reset Password</h2>
          <p>Enter your email to receive recovery instructions</p>
        </div>
        
        <div className="auth-card-content">
          {status.error && <div className="auth-error">{status.error}</div>}
          
          {status.success ? (
            <div className="text-center">
              <div style={{ color: 'var(--color-success)', marginBottom: '1rem', fontWeight: '500' }}>
                Password reset link generated!
              </div>
              {resetUrl && (
                <div style={{ marginBottom: '1rem' }}>
                  <a 
                    href={resetUrl} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    style={{ color: 'var(--color-primary)', textDecoration: 'underline' }}
                  >
                    Click here to reset your password
                  </a>
                </div>
              )}
              <Link to="/login">
                <Button variant="primary" fullWidth>Return to Login</Button>
              </Link>
            </div>
          ) : (
            <form onSubmit={handleForgotPassword}>
              <div className="auth-form-group">
                <Input
                  id="email"
                  type="email"
                  label="Email Address"
                  placeholder="name@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
              
              <Button type="submit" variant="primary" size="lg" fullWidth disabled={status.loading}>
                {status.loading ? 'Sending Link...' : 'Send Reset Link'}
              </Button>
            </form>
          )}

          <div className="auth-footer">
            Remember your password? 
            <Link to="/login" className="auth-footer-link">Back to Login</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

  export default ResetPassword;
