import React from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import AdminApplicationsPage from "./pages/AdminApplicationsPage";
import AdminCourseManagementPage from "./pages/AdminCourseManagementPage";
import AdminDashboard from "./pages/AdminDashboard";
import LoginPage from "./pages/LoginPage";
import StudentAdmissionStatusPage from "./pages/StudentAdmissionStatusPage";
import StudentChatPage from "./pages/StudentChatPage";

const App = () => (
  <>
    <Navbar />
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/student/chat" element={<StudentChatPage />} />
      <Route path="/student/status" element={<StudentAdmissionStatusPage />} />
      <Route path="/admin/dashboard" element={<AdminDashboard />} />
      <Route path="/admin/courses" element={<AdminCourseManagementPage />} />
      <Route path="/admin/applications" element={<AdminApplicationsPage />} />
      <Route path="*" element={<Navigate to="/login" />} />
    </Routes>
  </>
);

export default App;
