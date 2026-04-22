// import React from 'react';
// import { Outlet } from 'react-router-dom';
// import Sidebar from '../components/admin/Sidebar';
// import AdminNavbar from "../components/admin/AdminNavbar";
// import '../styles/admin.css';

// const AdminLayout = () => {
//   return (
//     <div className="admin-layout min-h-screen bg-slate-50 flex">
//       <Sidebar />
//       <main className="admin-main flex-1 p-6 bg-gray-50 min-h-screen">
//         <Outlet />
//       </main>
//     </div>
//   );
// };

// export default AdminLayout;

import React from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "../components/admin/Sidebar";
import AdminNavbar from "../components/admin/AdminNavbar";
import "./AdminLayout.css"; 

const AdminLayout = () => {
  return (
    <div className="admin-layout">

      <AdminNavbar />
     
      <div className="admin-container">

        <Sidebar />

        <div className="admin-content">
          <Outlet />
        </div>

      </div>

    </div>
  );
};

export default AdminLayout;