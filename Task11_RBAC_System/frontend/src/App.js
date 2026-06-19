import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";

import ProtectedRoute from "./components/ProtectedRoute";
import RoleManagement from "./pages/RoleManagement";
import AccessDenied from "./pages/AccessDenied";
function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route
          path="/"
          element={<Login />}
        />

        <Route
          path="/register"
          element={<Register />}
        />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />
        <Route
  path="/roles"
  element={
    <ProtectedRoute
      allowedRoles={["1"]}
    >
      <RoleManagement />
    </ProtectedRoute>
  }
/>
      <Route
  path="/access-denied"
  element={<AccessDenied />}
/>

      </Routes>
    </BrowserRouter>
  );
}

export default App;