// import React from 'react';
// import { NavLink } from 'react-router-dom';
// import Button from '../../components/common/Button';

// const navItems = [
//   { label: 'Dashboard', path: '/admin', icon: '📊' },
//   { label: 'Job Management', path: '/admin/jobs', icon: '💼' },
//   { label: 'Resume Screening', path: '/admin/resumes', icon: '📄' },
//   { label: 'Interview & Reports', path: '/admin/interviews', icon: '📅' },
//   { label: 'User Management', path: '/admin/users', icon: '👥' } // 👈 NEW
// ];

// const Sidebar = () => {
//   return (
//     <aside className="admin-sidebar w-72 bg-white border-r min-h-screen shadow-sm">
//       <div className="p-6 flex flex-col h-full">

//         {/* LOGO */}
//         <div className="mb-8">
//           <h1 className="text-2xl font-bold">HireSense</h1>
//           <p className="text-sm text-muted">Admin Panel</p>
//         </div>

//         {/* NAVIGATION */}
//         <nav className="flex-1 space-y-2">
//           {navItems.map((item) => (
//             <NavLink
//               key={item.path}
//               to={item.path}
//               end={item.path === '/admin'}
//               className={({ isActive }) =>
//                 `admin-nav-item block rounded-xl px-4 py-3 transition ${
//                   isActive
//                     ? 'bg-primary text-white font-semibold'
//                     : 'text-gray-700 hover:bg-gray-100'
//                 }`
//               }
//             >
//               <Button
//                 type="button"
//                 variant="text"
//                 className="w-full justify-start gap-2 p-0 text-inherit"
//               >
//                 <span>{item.icon}</span>
//                 <span>{item.label}</span>
//               </Button>
//             </NavLink>
//           ))}
//         </nav>

//         {/* FOOTER */}
//         <div className="mt-6 text-xs text-muted">
//           <p>Modern admin interface for job portal management.</p>
//         </div>

//       </div>
//     </aside>
//   );
// };

// export default Sidebar;

import React from 'react';
import { NavLink } from 'react-router-dom';
import Button from '../../components/common/Button';
import './Sidebar.css';

const navItems = [
  { label: 'Dashboard', path: '/admin', icon: '📊' },
  { label: 'Job Management', path: '/admin/jobs', icon: '💼' },
  { label: 'Resume Screening', path: '/admin/resumes', icon: '📄' },
  { label: 'Interview & Reports', path: '/admin/interviews', icon: '📅' },
  { label: 'User Management', path: '/admin/users', icon: '👥' }
];

const Sidebar = () => {
  return (
    <aside className="admin-sidebar">

      <div className="sidebar-container">

        {/* LOGO */}
        <div className="sidebar-logo">
          <h1>HireSense</h1>
          <p>Admin Panel</p>
        </div>

        {/* NAV */}
        <nav className="sidebar-nav">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/admin'}
              className={({ isActive }) =>
                `nav-item ${isActive ? 'active' : ''}`
              }
            >
              <Button type="button" variant="text" className="nav-button">
                <span>{item.icon}</span>
                <span>{item.label}</span>
              </Button>
            </NavLink>
          ))}
        </nav>

        {/* FOOTER */}
        <div className="sidebar-footer">
          <p>Modern admin interface for job portal management.</p>
        </div>

      </div>
    </aside>
  );
};

export default Sidebar;