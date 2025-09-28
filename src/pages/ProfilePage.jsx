// src/pages/ProfilePage.jsx
import React, { useEffect, useState } from "react";
import { getUserProfile, updateUserProfile } from "../api";

export default function ProfilePage({ location }) {
  const [user, setUser] = useState(location.state?.user || null);
  const [bio, setBio] = useState(user?.bio || "");
  const [message, setMessage] = useState("");

  const token = localStorage.getItem("token");

  useEffect(() => {
    if (!user && token) {
      getUserProfile(token).then(profile => {
        setUser(profile);
        setBio(profile.bio || "");
      });
    }
  }, [user, token]);

  const handleUpdate = async () => {
    if (!token) return;
    const res = await updateUserProfile(token, { bio });
    setUser(res);
    setMessage("Profile updated!");
    setTimeout(() => setMessage(""), 3000);
  };

  if (!user) return <p>Loading...</p>;

  return (
    <div className="profile-page" style={{ maxWidth: "500px", margin: "50px auto", fontFamily: "Arial, sans-serif" }}>
      <h2>{user.name}'s Profile</h2>
      <img src={user.imageUrl || "https://via.placeholder.com/120"} alt={user.name} style={{ width: "120px", borderRadius: "50%" }} />
      <p>Email: {user.email}</p>
      <p>Age: {user.age}</p>
      <p>City: {user.city}</p>
      <p>Interests: {user.interests?.join(", ")}</p>

      <div style={{ marginTop: "20px" }}>
        <textarea value={bio} onChange={e => setBio(e.target.value)} rows="4" style={{ width: "100%", padding: "8px", borderRadius: "8px" }} />
        <button onClick={handleUpdate} style={{ marginTop: "10px", padding: "10px", borderRadius: "8px", backgroundColor: "#D97706", color: "white", border: "none", cursor: "pointer" }}>
          Update Profile
        </button>
        {message && <p style={{ color: "green" }}>{message}</p>}
      </div>
    </div>
  );
}
