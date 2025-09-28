// src/pages/UserProfile.jsx
import React, { useEffect, useState } from "react";
import { getUserProfile, updateUserProfile } from "../api";
import { useLocation } from "react-router-dom";

export default function UserProfile() {
  const location = useLocation();
  const username = location.state?.user?.name || "Sara Mohamed"; // fallback
  const [user, setUser] = useState(location.state?.user || null);
  const [editMode, setEditMode] = useState(false);
  const [formData, setFormData] = useState({});

  useEffect(() => {
    if (!user) {
      getUserProfile(username).then((data) => {
        if (data) {
          setUser(data);
          setFormData(data);
        }
      });
    } else {
      setFormData(user);
    }
  }, [user, username]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSave = async () => {
    const updated = await updateUserProfile(username, formData);
    if (updated) {
      setUser(updated);
      setEditMode(false);
    }
  };

  if (!user) return <p>Loading...</p>;

  return (
    <div className="profile-page">
      <div className="profile-header">
        <img src={user.imageUrl} alt={user.name} className="profile-picture" />
        <div className="profile-info">
          {editMode ? (
            <>
              <input name="name" value={formData.name} onChange={handleChange} />
              <input name="age" type="number" value={formData.age} onChange={handleChange} />
              <input name="city" value={formData.city} onChange={handleChange} />
              <input
                name="interests"
                value={formData.interests.join(", ")}
                onChange={(e) => setFormData({ ...formData, interests: e.target.value.split(",").map(i => i.trim()) })}
              />
              <textarea name="bio" value={formData.bio} onChange={handleChange} />
              <button onClick={handleSave}>Save</button>
              <button onClick={() => setEditMode(false)}>Cancel</button>
            </>
          ) : (
            <>
              <h2>{user.name}, {user.age}</h2>
              <p>City: {user.city}</p>
              <p>Interests: {user.interests.join(", ")}</p>
              <p>{user.bio}</p>
              <button onClick={() => setEditMode(true)}>Edit Profile</button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
