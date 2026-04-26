import React, { useEffect, useState } from "react"; // 1. Import useState
import { useSelector } from "react-redux";

const AdminProfile = () => {
  const auth = useSelector((state) => state.auth);

  const [userData, setUserData] = useState(auth.user);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (auth.user) {
      setUserData(auth.user);
    }
  }, [auth.user]);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await fetch("/api/users/me", {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        });

        const data = await res.json();
        setUserData(data.user);

      } catch (error) {
        console.error("Failed to fetch profile:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  if (loading) return <div>Loading...</div>;

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Admin Profile</h2>

      <div className="bg-white shadow-md rounded-lg p-4">
        <p><strong>Name:</strong> {userData?.name}</p>
        <p><strong>Email:</strong> {userData?.email}</p>
        <p><strong>Role:</strong> {userData?.role}</p>
      </div>
    </div>
  );
};

export default AdminProfile;