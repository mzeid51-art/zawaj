// src/pages/ChatListPage.jsx
import { Link } from "react-router-dom";

export default function ChatListPage() {
  // دي بيانات تجريبية (ممكن تيجي من API بعدين)
  const chats = [
    { id: 1, name: "Sara Mohamed", lastMessage: "Hi, how are you?" },
    { id: 2, name: "Ahmed Ali", lastMessage: "Let's meet tomorrow." },
    { id: 3, name: "Mona Hassan", lastMessage: "Good night 🌙" },
  ];

  return (
    <div style={{ padding: 20 }}>
      <h2>Chats</h2>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {chats.map((chat) => (
          <li
            key={chat.id}
            style={{
              borderBottom: "1px solid #ccc",
              padding: "12px 0",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            {/* رابط يفتح صفحة المحادثة */}
            <Link
              to={`/chat/${chat.id}`}
              style={{
                textDecoration: "none",
                color: "black",
                flex: 1,
              }}
            >
              <div>
                <strong>{chat.name}</strong>
                <p style={{ margin: 0, color: "#555" }}>{chat.lastMessage}</p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
