import { Link } from "react-router-dom";
import "./Sidebar.css";

function Sidebar() {

  const role =
    localStorage.getItem("role_id");

  return (
    <div className="sidebar">

      <h2>RBAC</h2>

      {(role === "1" || role === "2") && (
        <Link to="/dashboard">
          Dashboard
        </Link>
      )}

      <Link to="/profile">
        Profile
      </Link>

      {role === "1" && (
        <Link to="/roles">
          Role Management
        </Link>
      )}

    </div>
  );
}

export default Sidebar;