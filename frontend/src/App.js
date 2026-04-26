import React from "react";
import {
  Routes,
  Route,
  Navigate,
  useLocation
} from "react-router-dom";
import Navbar from "./components/Navbar";   // ✅ Add this

import Home from "./pages/user/Home";
import ResumeUpload from "./pages/user/ResumeUpload";
import Jobs from "./pages/user/Jobs";
import JobDetail from "./pages/user/JobDetail";
import About from "./pages/user/About";
import Contact from "./pages/user/Contact";
import Login from "./pages/auth/Login";
import AdminLogin from "./pages/auth/AdminLogin";
import Signup from "./pages/auth/Signup";
import ResetPassword from "./pages/auth/ResetPassword";
import Profile from "./pages/user/Profile";
import AdminProfile from "./pages/admin/AdminProfile";
import UserDashboard from "./pages/user/UserDashboard";
import Applications from "./pages/user/Applications";
import AdminLayout from "./layout/AdminLayout";
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminJobsPage from "./pages/admin/Jobs";
import AdminResumesPage from "./pages/admin/Resumes";
import AdminInterviewsPage from "./pages/admin/Interviews";
import Users from "./pages/admin/UserMangement";
import ProtectedRoute from "./components/ProtectedRoute";
import Footer from "./components/Footer";

const AppLayout = () => {
  const location = useLocation();
  const hideAdminLayout = location.pathname === "/admin-login" || location.pathname.startsWith("/admin");

  return (
    <div className="app-container flex flex-col min-h-screen">
      {!hideAdminLayout && <Navbar />}

      <main className="flex-1">
        <Routes>
          {/* Home and utilities */}
          <Route path="/" element={<Home />} />
          <Route path="/resume-upload" element={<ResumeUpload />} />
          <Route path="/jobs" element={<Jobs />} />
          <Route path="/jobs/:id" element={<JobDetail />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />

          {/* Auth Routes */}
          <Route path="/login" element={<Login />} />
          <Route path="/admin-login" element={<AdminLogin />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/forgot-password" element={<ResetPassword />} />
          <Route path="/reset-password/:token" element={<ResetPassword />} />
          <Route path="/profile" element={<Profile />} />

          {/* Dashboard & admin */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <UserDashboard />
              </ProtectedRoute>
            }
          />         
          <Route path="/applications" element={<Applications />} />
          <Route
            path="/admin"
            element={
              <ProtectedRoute requiredRole="admin">
                <AdminLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<AdminDashboard />} />
            <Route path="profile" element={<AdminProfile />} /> {/* ✅ ADD */}
            <Route path="jobs" element={<AdminJobsPage />} />
            <Route path="resumes" element={<AdminResumesPage />} />
            <Route path="interviews" element={<AdminInterviewsPage />} />
            <Route path="users" element={<Users />} />
          </Route>

          {/* Fallback */}
          <Route path="*" element={<div>Page Not Found</div>} />
        </Routes>
      </main>

      {!hideAdminLayout && <Footer />}
    </div>
  );
};

const App = () => <AppLayout />;
export default App;