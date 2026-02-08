import React from "react";

const ChatWindow = ({ messages }) => (
  <div className="chat-window">
    {messages.map((msg, index) => (
      <div key={index} className={`message ${msg.sender}`}>
        <span>{msg.text}</span>
      </div>
    ))}
  </div>
);

export default ChatWindow;
