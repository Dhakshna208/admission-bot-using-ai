import React, { useEffect, useState } from "react";
import ChatWindow from "../components/ChatWindow";
import { chatApi } from "../services/api";

const StudentChatPage = () => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  useEffect(() => {
    chatApi.history().then(({ data }) => setMessages(data)).catch(() => {});
  }, []);

  const send = async () => {
    if (!input.trim()) return;
    const userMsg = { sender: "student", text: input };
    setMessages((prev) => [...prev, userMsg]);
    const { data } = await chatApi.send(input);
    setMessages((prev) => [...prev, { sender: "bot", text: data.reply }]);
    setInput("");
  };

  return (
    <div className="page">
      <h2>Student Chatbot</h2>
      <ChatWindow messages={messages} />
      <div className="chat-input">
        <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Ask about admissions..." />
        <button onClick={send}>Send</button>
      </div>
    </div>
  );
};

export default StudentChatPage;
