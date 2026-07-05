// src/components/Navbar.js

import { NavLink, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  const token = localStorage.getItem("token");

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <nav>
      <NavLink to="/">Home</NavLink>

      {token && (
        <NavLink to="/students">
          Students
        </NavLink>
      )}

      {token && (
        <NavLink to="/students/add">
          Add Student
        </NavLink>
      )}

      {!token ? (
        <NavLink to="/login">
          Login
        </NavLink>
      ) : (
        <button onClick={logout}>
          Logout
        </button>
      )}
    </nav>
  );
}

export default Navbar;