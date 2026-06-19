import { useEffect, useState } from "react";
import API from "../services/api";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import "./Profile.css";

function Profile() {
  const [user, setUser] = useState({});

  let roleName = "";

  if (user.role_id === 1) {
    roleName = "Admin";
  } else if (user.role_id === 2) {
    roleName = "Manager";
  } else if (user.role_id === 3) {
    roleName = "Instructor";
  } else if (user.role_id === 4) {
    roleName = "Student";
  }

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await API.get("/users/profile", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setUser(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <>
      <Sidebar />

      <div className="profile-container">
        <Navbar />

        <div className="profile-card">

          <div className="profile-header">

            <div className="avatar">
              {user.name ? user.name.charAt(0) : "U"}
            </div>

            <h2>{user.name}</h2>

          </div>

          <div className="profile-info">

            <p>
              <strong>Email:</strong> {user.email}
            </p>

            <p>
              <strong>Role:</strong> {roleName}
            </p>

            <p>
              <strong>Status:</strong> {user.status}
            </p>

            <p>
              <strong>Last Login:</strong>{" "}
              {user.last_login
                ? new Date(user.last_login).toLocaleString()
                : "No Login Yet"}
            </p>

          </div>

        </div>
      </div>
    </>
  );
}

export default Profile;