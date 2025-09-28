import React, { useEffect, useState } from "react";
import { io } from "socket.io-client";

// الاتصال بالسيرفر
const socket = io("http://localhost:3000");

export default function Chat() {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    // استقبال الرسائل
    socket.on("receiveMessage", (msg) => {
      setMessages((prev) => [...prev, msg]);
    });

    // تنظيف عند الخروج
    return () => {
      socket.off("receiveMessage");
    };
  }, []);

  const sendMessage = () => {
    if (message.trim() === "") return;
    socket.emit("sendMessage", message);
    setMessages((prev) => [...prev, `Me: ${message}`]);
    setMessage("");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>💬 Chat Room</h2>
      <div
        style={{
          border: "1px solid #ccc",
          padding: "10px",
          height: "300px",
          overflowY: "auto",
          marginBottom: "10px",
        }}
      >
        {messages.map((msg, i) => (
          <p key={i}>{msg}</p>
        ))}
      </div>
      <input
        type="text"
        placeholder="Type your message..."
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        style={{ padding: "5px", width: "70%" }}
      />
      <button
        onClick={sendMessage}
        style={{ padding: "5px 10px", marginLeft: "10px" }}
      >
        Send
      </button>
    </div>
  );
}
