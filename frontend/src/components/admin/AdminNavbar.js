import React, { useState } from "react";
import { FaUser } from "react-icons/fa";
import ProfileDropDown from "./ProfileDropDown";
import "./AdminNavbar.css";

const AdminNavbar = () => {
  const [showDropdown, setShowDropdown] = useState(false);

  return (
    <div className="navbar">

      <div className="navbar-left">
        {/* optional search */}
      </div>

      <div className="navbar-right">

        <div
          className="profile-wrapper"
          onClick={() => setShowDropdown(!showDropdown)}
        >
          <FaUser className="profile-icon" />
          {showDropdown && <ProfileDropDown />}
        </div>

      </div>
    </div>
  );
};

export default AdminNavbar;