// src/api.js
import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:3000/api",
});

// إضافة التوكن لكل طلب
API.interceptors.request.use((req) => {
  const token = localStorage.getItem("token");
  if (token) {
    req.headers.Authorization = `Bearer ${token}`;
  }
  return req;
});

// ==================== Auth ====================
export const registerUser = (data) => API.post("/auth/register", data);
export const loginUser = (data) => API.post("/auth/login", data);

// ==================== Profile ====================
export const getProfile = () => API.get("/profile");
export const updateProfile = (data) => API.put("/profile", data);

// ✅ Aliases علشان أي كود قديم يستخدم أسماء مختلفة
export const getUserProfile = getProfile;
export const updateUserProfile = updateProfile;

// ==================== Users ====================
export const searchUsers = (query) => API.get(`/profile/search?q=${query}`);

// ==================== Chats ====================
export const getChats = () => API.get("/chats");
export const sendMessage = (receiverId, text) =>
  API.post("/chats", { receiverId, text });
