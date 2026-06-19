import "./Navbar.css";

function Navbar() {

  const logout = () => {
    localStorage.clear();
    window.location.href="/";
  };

  return (
    <div className="navbar">

      <h2>RBAC Management System</h2>

      <button onClick={logout}>
        Logout
      </button>

    </div>
  );
}

export default Navbar;