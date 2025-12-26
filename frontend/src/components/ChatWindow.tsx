import React, { useState } from "react";
import axios from "axios";

interface ChatWindowProps {
  setOpenChat: (open: boolean) => void;
}

interface ChatMessage {
  sender: "user" | "bot";
  text: string;
}

const ChatWindow: React.FC<ChatWindowProps> = ({ setOpenChat }) => {
  const [msg, setMsg] = useState<string>("");
  const [chat, setChat] = useState<ChatMessage[]>([]);

  const sendMessage = async () => {
    if (!msg.trim()) return;

    const userMessage: ChatMessage = { sender: "user", text: msg };

    // Add user message first
    setChat((prev) => [...prev, userMessage]);

    try {
      const res = await axios.post("http://localhost:5000/api/ai/chat", {
        message: msg, // 🔥 NO USER ID
      });

      const botMessage: ChatMessage = {
        sender: "bot",
        text: res.data.reply,
      };

      // Add ONLY bot reply → avoids double messages
      setChat((prev) => [...prev, botMessage]);
    } catch (err) {
      setChat((prev) => [
        ...prev,
        { sender: "bot", text: "Error connecting to AI." },
      ]);
    }

    setMsg(""); // clear input
  };

  return (
    <div
      style={{
        position: "fixed",
        bottom: "100px",
        right: "20px",
        width: "340px",
        height: "430px",
        background: "white",
        borderRadius: "16px",
        boxShadow: "0px 4px 12px rgba(0,0,0,0.2)",
        display: "flex",
        flexDirection: "column",
        padding: "16px",
        zIndex: 9999,
      }}
    >
      <div style={{ fontSize: "20px", fontWeight: "bold" }}>
        AI Assistant
        <span
          style={{
            float: "right",
            cursor: "pointer",
            fontSize: "22px",
            color: "red",
          }}
          onClick={() => setOpenChat(false)}
        >
          ✖
        </span>
      </div>

      {/* Chat Box */}
      <div
        style={{
          flex: 1,
          marginTop: "12px",
          overflowY: "auto",
          paddingRight: "6px",
        }}
      >
        {chat.map((m, i) => (
          <div
            key={i}
            style={{
              textAlign: m.sender === "user" ? "right" : "left",
              marginBottom: "12px",
            }}
          >
            <span
              style={{
                padding: "10px 14px",
                borderRadius: "12px",
                display: "inline-block",
                background:
                  m.sender === "user" ? "#4F46E5" : "#E5E7EB",
                color: m.sender === "user" ? "white" : "black",
                maxWidth: "80%",
              }}
            >
              {m.text}
            </span>
          </div>
        ))}
      </div>

      {/* Input Area */}
      <div style={{ display: "flex", marginTop: "8px" }}>
        <input
          value={msg}
          onChange={(e) => setMsg(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
          placeholder="Type a message..."
          style={{
            flex: 1,
            padding: "10px",
            borderRadius: "8px",
            border: "1px solid #ccc",
          }}
        />

        <button
          onClick={sendMessage}
          style={{
            marginLeft: "8px",
            background: "#4F46E5",
            color: "white",
            padding: "10px 14px",
            borderRadius: "8px",
            cursor: "pointer",
          }}
        >
          ➤
        </button>
      </div>
    </div>
  );
};

export default ChatWindow;
