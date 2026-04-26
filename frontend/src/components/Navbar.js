import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../redux/slices/authSlice';
import Button from './common/Button';
import './Navbar.css';

const Navbar = () => {
  const { isAuthenticated, user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const isActive = (path) => location.pathname === path ? 'active' : '';

  const handleLogout = () => {
    const role = localStorage.getItem("role");
    console.log(`🚪 Logging out user with role: ${role}`);
    dispatch(logout());
    setIsMobileMenuOpen(false);

    if (role === "admin") {
      navigate("/admin-login", { replace: true });
    } else {
      navigate("/login", { replace: true });
    }
  };

  return (
    <nav className="navbar">
      <div className="navbar-container container flex flex-between">
        <Link to="/" className="navbar-logo">
          Hire<span>Sense</span>
        </Link>

        {/* Desktop Menu */}
        <div className="navbar-links hidden md:flex">
          <Link to="/" className={`nav-link ${isActive('/')}`}>Home</Link>
          <Link to="/jobs" className={`nav-link ${isActive('/jobs')}`}>Find Jobs</Link>
          <Link to="/about" className={`nav-link ${isActive('/about')}`}>About</Link>
          <Link to="/contact" className={`nav-link ${isActive('/contact')}`}>Contact</Link>
          
          {isAuthenticated && user?.role !== 'admin' && (
            <Link to="/resume-upload" className={`nav-link ${isActive('/resume-upload')}`}>Resume Tool</Link>
          )}
        </div>

        <div className="navbar-auth hidden md:flex">
          {isAuthenticated ? (
            <div className="flex flex-center gap-2">
              <Link to={user?.role === 'admin' ? '/admin' : '/dashboard'} className="nav-profile-btn">
                Dashboard
              </Link>
              <Button variant="outline" size="sm" onClick={handleLogout}>Log out</Button>
              <Button variant="outline" size="sm" onClick={() => navigate('/profile')}>Profile</Button>
            </div>
          ) : (
            <div className="flex gap-1">
              <Link to="/login">
                <Button variant="text" size="sm">Log In</Button>
              </Link>
              <Link to="/signup">
                <Button variant="primary" size="sm">Sign Up</Button>
              </Link>
            </div>
          )}
        </div>

        {/* Mobile menu button */}
        <div className="md:hidden flex flex-center">
          <Button 
            variant="text" 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            style={{ fontSize: '1.5rem', padding: '0.5rem' }}
          >
            {isMobileMenuOpen ? '✕' : '☰'}
          </Button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <div className="mobile-menu block md:hidden">
          <Link to="/" className="mobile-nav-link" onClick={() => setIsMobileMenuOpen(false)}>Home</Link>
          <Link to="/jobs" className="mobile-nav-link" onClick={() => setIsMobileMenuOpen(false)}>Find Jobs</Link>
          <Link to="/about" className="mobile-nav-link" onClick={() => setIsMobileMenuOpen(false)}>About</Link>
          
          {isAuthenticated ? (
            <>
              <Link to={user?.role === 'admin' ? '/admin' : '/dashboard'} className="mobile-nav-link" onClick={() => setIsMobileMenuOpen(false)}>Dashboard</Link>
              <div className="mobile-auth-buttons">
                <Button variant="outline" fullWidth onClick={handleLogout} style={{color: 'var(--color-error)'}}>Log Out</Button>
              </div>
            </>
          ) : (
            <div className="mobile-auth-buttons">
              <Link to="/login" onClick={() => setIsMobileMenuOpen(false)}>
                <Button variant="outline" fullWidth className="mb-1">Log In</Button>
              </Link>
              <Link to="/signup" onClick={() => setIsMobileMenuOpen(false)}>
                <Button variant="primary" fullWidth>Sign Up</Button>
              </Link>
            </div>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
