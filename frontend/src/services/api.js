import axios from "axios";

const API_BASE = process.env.REACT_APP_API_BASE || (window.location.hostname === "localhost" ? "http://localhost:5000/api" : "/api");

const api = axios.create({ baseURL: API_BASE });

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export const authApi = {
  login: (payload) => api.post("/auth/login", payload),
  register: (payload) => api.post("/auth/register", payload)
};

export const courseApi = {
  list: () => api.get("/courses"),
  create: (payload) => api.post("/courses", payload),
  update: (id, payload) => api.put(`/courses/${id}`, payload),
  remove: (id) => api.delete(`/courses/${id}`)
};

export const chatApi = {
  history: () => api.get("/chat/history"),
  send: (message) => api.post("/chat/message", { message })
};

export const admissionApi = {
  myApplications: () => api.get("/admissions/my"),
  allApplications: () => api.get("/admissions"),
  updateStatus: (id, status) => api.patch(`/admissions/${id}/status`, { status })
};

export default api;
