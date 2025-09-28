// src/pages/RegisterPage.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { registerUser, getUserProfile } from "../api";

export default function RegisterPage() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    age: "",
    city: "",
    interests: ""
  });
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const interestsArray = formData.interests
        ? formData.interests.split(",").map(i => i.trim())
        : [];

      const res = await registerUser({ ...formData, interests: interestsArray });

      if (res.token) {
        localStorage.setItem("token", res.token);
        const profile = await getUserProfile(res.token);
        console.log("User Profile:", profile);
        navigate("/profile", { state: { user: profile } });
      } else {
        setError(res.message || "Registration failed");
      }
    } catch (err) {
      console.error("Registration error:", err);
      setError("Server error, try again later.");
    }
  };

  return (
    <div className="register-page" style={{ maxWidth: "400px", margin: "50px auto", fontFamily: "Arial, sans-serif" }}>
      <h2>Register</h2>
      <form onSubmit={handleRegister} style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
        <input type="text" name="name" placeholder="Name" value={formData.name} onChange={handleChange} required />
        <input type="email" name="email" placeholder="Email" value={formData.email} onChange={handleChange} required />
        <input type="password" name="password" placeholder="Password" value={formData.password} onChange={handleChange} required />
        <input type="number" name="age" placeholder="Age" value={formData.age} onChange={handleChange} />
        <input type="text" name="city" placeholder="City" value={formData.city} onChange={handleChange} />
        <input type="text" name="interests" placeholder="Interests (comma separated)" value={formData.interests} onChange={handleChange} />
        {error && <p style={{ color: "red" }}>{error}</p>}
        <button type="submit" style={{ padding: "10px", borderRadius: "8px", backgroundColor: "#0F766E", color: "white", border: "none", cursor: "pointer" }}>
          Register
        </button>
      </form>
    </div>
  );
}
