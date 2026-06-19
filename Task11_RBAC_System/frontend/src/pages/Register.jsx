import { useState } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";
import "./Register.css";

function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role_id: 4,
  });

  const handleRegister = async () => {
    try {
      await API.post("/auth/register", form);
      alert("Registration Successful");
    } catch (err) {
      alert("Registration Failed");
    }
  };

  return (
    <div className="register-page">

      <div className="register-card">

        <h1>Create Account</h1>
        <p>Register to access the RBAC System</p>

        <input
          type="text"
          placeholder="Full Name"
          onChange={(e) =>
            setForm({ ...form, name: e.target.value })
          }
        />

        <input
          type="email"
          placeholder="Email Address"
          onChange={(e) =>
            setForm({ ...form, email: e.target.value })
          }
        />

        <input
          type="password"
          placeholder="Password"
          onChange={(e) =>
            setForm({ ...form, password: e.target.value })
          }
        />

        <select
          onChange={(e) =>
            setForm({
              ...form,
              role_id: Number(e.target.value),
            })
          }
        >
          <option value="4">Student</option>
          <option value="3">Instructor</option>
          <option value="2">Manager</option>
          
        </select>

        <button onClick={handleRegister}>
          Register
        </button>

        <div className="register-footer">
          Already have an account?
          <Link to="/"> Login</Link>
        </div>

      </div>

    </div>
  );
}

export default Register;