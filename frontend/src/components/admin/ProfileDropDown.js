import React from "react";
import { useNavigate } from "react-router-dom";

const ProfileDropDown = ({ onClose }) => {
  const navigate = useNavigate();

  const handleProfileClick = () => {
    navigate("/admin/profile");
    onClose?.();
  };

  
  const handleLogout = () => {
    const role = localStorage.getItem("role");
    console.log(`🚪 profile drop down Logging out user with role: ${role}`);

    localStorage.removeItem("token");
    localStorage.removeItem("role");

    onClose?.();
    if (role === "admin") {
      navigate("/admin-login", { replace: true });
    } else {
      navigate("/login", { replace: true });
    }
  };

  return (
    <div className="profile-dropdown">

      <div className="dropdown-item" onClick={handleProfileClick}>
        My Profile
      </div>


      <div className="dropdown-item logout" onClick={handleLogout}>
        Logout
      </div>

    </div>
  );
};

export default ProfileDropDown;