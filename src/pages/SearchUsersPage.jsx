// src/pages/SearchUsersPage.jsx
import React, { useState } from "react";
import { searchUsers } from "../api";
import { useNavigate } from "react-router-dom";

export default function SearchUsersPage() {
  const [filters, setFilters] = useState({ city: "", minAge: "", maxAge: "", interests: "" });
  const [results, setResults] = useState([]);
  const navigate = useNavigate();

  const handleSearch = async () => {
    const interestsArray = filters.interests ? filters.interests.split(",").map(i => i.trim()) : [];
    const searchData = { ...filters, interests: interestsArray };
    const res = await searchUsers(searchData);
    setResults(res);
  };

  const handleUserClick = (user) => {
    navigate(`/profile`, { state: { user } });
  };

  return (
    <div className="search-page" style={{ maxWidth: "600px", margin: "50px auto", fontFamily: "Arial, sans-serif" }}>
      <h2>Search Users</h2>
      <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", marginBottom: "20px" }}>
        <input placeholder="City" value={filters.city} onChange={e => setFilters({...filters, city: e.target.value})} />
        <input placeholder="Min Age" type="number" value={filters.minAge} onChange={e => setFilters({...filters, minAge: e.target.value})} />
        <input placeholder="Max Age" type="number" value={filters.maxAge} onChange={e => setFilters({...filters, maxAge: e.target.value})} />
        <input placeholder="Interests (comma)" value={filters.interests} onChange={e => setFilters({...filters, interests: e.target.value})} />
        <button onClick={handleSearch} style={{ padding: "8px 15px", borderRadius: "8px", backgroundColor: "#D97706", color: "white", border: "none" }}>
          Search
        </button>
      </div>
      <div>
        {results.length === 0 ? <p>No matches found</p> : results.map((user, idx) => (
          <div key={idx} onClick={() => handleUserClick(user)} style={{ display: "flex", gap: "15px", padding: "10px", backgroundColor: "#6EE7B7", borderRadius: "10px", marginBottom: "10px", cursor: "pointer" }}>
            <img src={user.imageUrl} alt={user.name} style={{ width: "60px", height: "60px", borderRadius: "50%", border: "2px solid #D97706" }} />
            <div>
              <h3>{user.name}, {user.age}</h3>
              <p>{user.city}</p>
              <p>Interests: {user.interests.join(", ")}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
