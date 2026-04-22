import React from "react";
import { useNavigate } from "react-router-dom";

const ProfileDropDown = ({ onClose }) => {
  const navigate = useNavigate();

  const handleProfileClick = () => {
    navigate("/admin/profile");
    onClose?.();
  };

  const handleLogout = () => {
    // remove auth data
    localStorage.removeItem("token");

    // close dropdown
    onClose?.();

    // redirect to admin login page
    navigate("/admin-login");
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