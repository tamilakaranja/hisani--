import { useState } from "react";

const quickReplies = ["Send me the report", "How can I help more?", "Share this campaign"];

function ChatPanel({ chat, messages, onSend }) {
  const [text, setText] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    if (text.trim() === "") return;
    onSend(text.trim());
    setText("");
  }