// import React, { useEffect, useState } from "react";
// import { Card, CardHeader, CardContent } from "../../components/common/Card";
// import axios from "../../utils/axios";

// const Users = () => {
//   const [users, setUsers] = useState([]);

//   // FETCH USERS
//   useEffect(() => {
//     const fetchUsers = async () => {
//       try {
//         const { data } = await axios.get("/admin/users");
//         setUsers(Array.isArray(data) ? data : data?.users || []);
//       } catch (error) {
//         console.log(error);
//       }
//     };

//     fetchUsers();
//   }, []);

//   return (
//     <div className="admin-page container mx-auto space-y-6">
//       {/* HEADER */}
//       <div>
//         <h1 className="text-3xl font-bold">User Management</h1>
//         <p className="text-muted">
//           View all registered users and manage accounts.
//         </p>
//       </div>

//       {/* TABLE */}
//       <Card>
//         <CardHeader>All Users ({users.length})</CardHeader>

//         <CardContent className="p-0">
//           <div className="overflow-x-auto">
//             <table className="admin-table w-full">
//               <thead>
//                 <tr>
//                   <th>Name</th>
//                   <th>Email</th>
//                   <th>Phone</th>
//                   <th>Role</th>
//                   <th>Status</th>
//                 </tr>
//               </thead>

//               <tbody>
//                 {users.map((user) => (
//                   <tr key={user._id}>
//                     <td className="font-bold">{user.name}</td>

//                     <td className="text-muted">{user.email}</td>

//                     <td>{user.phone || "N/A"}</td>

//                     <td>
//                       <span className="px-2 py-1 text-xs rounded bg-blue-100 text-blue-700">
//                         {user.role}
//                       </span>
//                     </td>

//                     <td>
//                       <span
//                         className={`px-2 py-1 text-xs rounded ${
//                           user.isActive
//                             ? "bg-green-500 text-white"
//                             : "bg-red-500 text-white"
//                         }`}
//                       >
//                         {user.isActive ? "Active" : "Blocked"}
//                       </span>
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//         </CardContent>
//       </Card>
//     </div>
//   );
// };

// export default Users;



import React, { useEffect, useState } from "react";
import { Card, CardHeader, CardContent } from "../../components/common/Card";
import axios from "../../utils/axios";
import "./UserMangement.css";

const Users = () => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const { data } = await axios.get("/admin/users");
        setUsers(Array.isArray(data) ? data : data?.users || []);
      } catch (error) {
        console.log(error);
      }
    };

    fetchUsers();
  }, []);

  return (
    <div className="admin-page container space-y-6">
      {/* HEADER */}
      <div className="users-header">
        <h1 className="title">User Management</h1>
        <p className="subtitle">
          View all registered users and manage accounts.
        </p>
      </div>

      {/* TABLE */}
      <Card>
        <CardHeader>All Users ({users.length})</CardHeader>

        <CardContent className="p-0">
          <div className="table-wrapper">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Role</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {users.map((user) => (
                  <tr key={user._id}>
                    <td className="bold">{user.name}</td>
                    <td className="muted">{user.email}</td>
                    <td>{user.phone || "N/A"}</td>

                    <td>
                      <span className="role-badge">{user.role}</span>
                    </td>

                    <td>
                      <span
                        className={`status-badge ${
                          user.isActive ? "status-active" : "status-blocked"
                        }`}
                      >
                        {user.isActive ? "Active" : "Blocked"}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Users;