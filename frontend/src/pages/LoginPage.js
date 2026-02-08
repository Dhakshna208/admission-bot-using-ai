import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { authApi } from "../services/api";

const LoginPage = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [isRegister, setIsRegister] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    const method = isRegister ? authApi.register : authApi.login;
    const payload = isRegister ? { ...form, name: "Student" } : form;
    const { data } = await method(payload);
    localStorage.setItem("token", data.token);
    localStorage.setItem("role", data.user.role);
    navigate(data.user.role === "admin" ? "/admin/dashboard" : "/student/chat");
  };

  return (
    <div className="page">
      <h2>{isRegister ? "Student Register" : "Login"}</h2>
      <form onSubmit={submit} className="card form">
        <input placeholder="Email" onChange={(e) => setForm({ ...form, email: e.target.value })} required />
        <input
          type="password"
          placeholder="Password"
          onChange={(e) => setForm({ ...form, password: e.target.value })}
          required
        />
        <button type="submit">Submit</button>
      </form>
      <button onClick={() => setIsRegister((prev) => !prev)} className="link-btn">
        {isRegister ? "Already have account? Login" : "New student? Register"}
      </button>
    </div>
  );
};

export default LoginPage;
