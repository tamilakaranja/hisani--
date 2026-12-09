import { useState } from "react";

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState([
    { role: "assistant", content: "Hi! Ask me anything about Hisani." },
  ]);

  async function send() {
    if (!input.trim() || loading) return;
    const next = [...messages, { role: "user", content: input }];
    setMessages(next);
    setInput("");
    setLoading(true);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        // skip the first greeting so the list starts with a user message
        body: JSON.stringify({ messages: next.slice(1) }),
      });
      const data = await res.json();
      setMessages([...next, { role: "assistant", content: data.reply || "Sorry, something went wrong." }]);
    } catch {
      setMessages([...next, { role: "assistant", content: "Sorry, something went wrong." }]);
    }
    setLoading(false);
  }

  return (
    <div style={{ position: "fixed", bottom: 20, right: 20, zIndex: 50 }}>
      {open && (
        <div style={{ width: 320, height: 400, background: "#fff", color: "#111", borderRadius: 12, boxShadow: "0 4px 20px rgba(0,0,0,.25)", display: "flex", flexDirection: "column", marginBottom: 10 }}>
          <div style={{ flex: 1, overflowY: "auto", padding: 12 }}>
            {messages.map((m, i) => (
              <p key={i} style={{ textAlign: m.role === "user" ? "right" : "left", margin: "8px 0" }}>
                {m.content}
              </p>
            ))}
            {loading && <p>...</p>}
          </div>
          <div style={{ display: "flex", borderTop: "1px solid #ddd" }}>
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && send()}
              placeholder="Ask a question..."
              style={{ flex: 1, padding: 10, border: "none", outline: "none" }}
            />
            <button onClick={send}>Send</button>
          </div>
        </div>
      )}
      <button onClick={() => setOpen(!open)} style={{ padding: "10px 16px", borderRadius: 999 }}>
        {open ? "Close" : "Ask about Hisani"}
      </button>
    </div>
  );
}
