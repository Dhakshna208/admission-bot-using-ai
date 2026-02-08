import React from "react";
import { Link } from "react-router-dom";

const AdminDashboard = () => (
  <div className="page">
    <h2>Admin Dashboard</h2>
    <div className="card">
      <p>Manage courses and student applications.</p>
      <Link to="/admin/courses">Go to Course Management</Link>
      <br />
      <Link to="/admin/applications">Go to Applications</Link>
    </div>
  </div>
);

export default AdminDashboard;
