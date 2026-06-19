import { useEffect, useState } from "react";
import "./Dashboard.css";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import API from "../services/api";

import {
  FaUsers,
  FaUserShield,
  FaGraduationCap,
  FaUserCheck,
} from "react-icons/fa";

function Dashboard() {
  const [stats, setStats] = useState({
    totalUsers: 0,
    activeUsers: 0,
    admins: 0,
    managers: 0,
    instructors: 0,
    students: 0,
  });

  const [userName, setUserName] = useState("");

  const role = localStorage.getItem("role_id");

  let roleName = "";

  if (role === "1") {
    roleName = "Admin";
  } else if (role === "2") {
    roleName = "Manager";
  } else if (role === "3") {
    roleName = "Instructor";
  } else if (role === "4") {
    roleName = "Student";
  }

  useEffect(() => {
    fetchDashboardStats();
    fetchProfile();
  }, []);

  const fetchDashboardStats = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await API.get("/dashboard/stats", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setStats(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  const fetchProfile = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await API.get("/users/profile", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setUserName(res.data.name);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <>
      <Sidebar />

      <div className="main-content">
        <Navbar />

        <div className="welcome-section">
          <h1>Welcome, {userName}</h1>
          <p>{roleName} Dashboard</p>
        </div>

        <div className="stats-grid">

          <div className="stat-card">
            <FaUsers className="icon" />
            <h3>Total Users</h3>
            <p>{stats.totalUsers}</p>
          </div>

          <div className="stat-card">
            <FaUserCheck className="icon" />
            <h3>Active Users</h3>
            <p>{stats.activeUsers}</p>
          </div>

          <div className="stat-card">
            <FaUserShield className="icon" />
            <h3>Admins</h3>
            <p>{stats.admins}</p>
          </div>

          <div className="stat-card">
            <FaUsers className="icon" />
            <h3>Managers</h3>
            <p>{stats.managers}</p>
          </div>

          <div className="stat-card">
            <FaUsers className="icon" />
            <h3>Instructors</h3>
            <p>{stats.instructors}</p>
          </div>

          <div className="stat-card">
            <FaGraduationCap className="icon" />
            <h3>Students</h3>
            <p>{stats.students}</p>
          </div>

        </div>
      </div>
    </>
  );
}

export default Dashboard;