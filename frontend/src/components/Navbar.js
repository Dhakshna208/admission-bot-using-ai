import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => (
  <nav className="navbar">
    <h3>AdmissionBot</h3>
    <div>
      <Link to="/login">Login</Link>
      <Link to="/student/chat">Student Chat</Link>
      <Link to="/admin/dashboard">Admin</Link>
    </div>
  </nav>
);

export default Navbar;
