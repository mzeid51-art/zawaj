// src/pages/MatchesPage.jsx
import { useEffect, useState } from "react";
import api from "../api";
import { useNavigate } from "react-router-dom";

export default function MatchesPage() {
  const [matches, setMatches] = useState([]);
  const nav = useNavigate();

  useEffect(() => {
    const fetch = async () => {
      const token = localStorage.getItem("token");
      if (!token) { alert("Please login first"); nav("/login"); return; }
      try {
        const res = await api.get("/matches", { headers: { Authorization: `Bearer ${token}` } });
        if (res.data.success) setMatches(res.data.matches);
      } catch (err) {
        console.error(err);
        alert("Error fetching matches");
      }
    };
    fetch();
  }, [nav]);

  return (
    <div style={{ textAlign: "center", marginTop: 30 }}>
      <h2>Your Matches</h2>
      {matches.length === 0 ? <p>No matches yet. Explore cards to get matches!</p> : (
        <ul style={{ listStyle: "none", padding: 0 }}>
          {matches.map(m => (
            <li key={m.matchId} style={{ margin: "12px 0", border: "1px solid #ddd", padding: 12, display: "flex", alignItems: "center", justifyContent: "center" }}>
              {m.user?.profile?.photo && <img src={`http://localhost:3000${m.user.profile.photo}`} alt="p" width={80} style={{ borderRadius: 8, marginRight: 12 }} />}
              <div>
                <strong>{m.user?.profile?.name || "Unknown"}</strong><br/>
                {m.user?.profile?.age} y/o, {m.user?.profile?.city}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
