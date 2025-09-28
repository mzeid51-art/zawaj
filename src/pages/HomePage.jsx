// src/pages/HomePage.jsx
import { Link } from "react-router-dom";

export default function HomePage() {
  return (
    <div style={{ textAlign: "center", marginTop: 50 }}>
      <h1>Welcome to Zawaj Plus</h1>
      <div style={{ marginTop: 20 }}>
        <Link to="/login"><button style={{ margin: 5 }}>Login</button></Link>
        <Link to="/profile"><button style={{ margin: 5 }}>Profile</button></Link>
        <Link to="/matches"><button style={{ margin: 5 }}>Matches</button></Link>
        <Link to="/chat"><button style={{ margin: 5 }}>Chat</button></Link>
      </div>
    </div>
  );
}
