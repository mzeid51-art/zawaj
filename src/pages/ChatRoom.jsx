// src/pages/ChatRoom.jsx
import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { sendMessage } from "../api";

export default function ChatRoom() {
  const location = useLocation();
  const { chat, username } = location.state;
  const [messages, setMessages] = useState(chat.messages || []);
  const [newMsg, setNewMsg] = useState("");

  const handleSend = async () => {
    if (!newMsg.trim()) return;
    const updatedChat = await sendMessage(chat._id, username, newMsg);
    if (updatedChat) {
      setMessages(updatedChat.messages);
      setNewMsg("");
    }
  };

  return (
    <div className="chat-room-page">
      <h2>Chat with {chat.participants.find(p => p !== username)}</h2>
      <div className="chat-messages">
        {messages.map((msg, idx) => (
          <div key={idx} className={`chat-message ${msg.sender === username ? "outgoing" : "incoming"}`}>
            {msg.text}
            <span className="msg-time">{msg.time}</span>
          </div>
        ))}
      </div>
      <div className="chat-input">
        <input
          placeholder="Type a message..."
          value={newMsg}
          onChange={(e) => setNewMsg(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
        />
        <button onClick={handleSend}>Send</button>
      </div>
    </div>
  );
}
