import { useState, useRef, useEffect } from "react";

const TITLE = "Hisani Assistant";
const GREETING = "Hi! Ask me anything about Hisani.";

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState([{ role: "assistant", content: GREETING }]);
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading, open]);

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
    <div className="fixed bottom-4 right-4 z-50 max-sm:left-4">
      {open && (
        <div className="mb-3 flex h-[460px] w-[340px] flex-col overflow-hidden rounded-3xl border border-line bg-white shadow-2xl max-sm:h-[70vh] max-sm:w-full dark:border-[#1B2840] dark:bg-[#0b1325]">
          {/* header */}
          <div className="flex items-center justify-between bg-forest px-4 py-3.5 font-serif text-lg font-bold text-white">
            <span>{TITLE}</span>
            <button
              onClick={() => setOpen(false)}
              aria-label="Close chat"
              className="text-2xl leading-none text-white/80 hover:text-white"
            >
              ×
            </button>
          </div>

          {/* messages */}
          <div className="flex flex-1 flex-col gap-2 overflow-y-auto bg-[#EEF5F1] p-3.5 dark:bg-black">
            {messages.map((m, i) => (
              <div
                key={i}
                className={
                  "max-w-[82%] whitespace-pre-wrap break-words rounded-2xl px-3.5 py-2 text-sm leading-relaxed " +
                  (m.role === "user"
                    ? "self-end rounded-br-sm bg-forest text-white"
                    : "self-start rounded-bl-sm border border-line bg-white text-navy dark:border-[#1B2840] dark:bg-[#0b1325] dark:text-[#9FB5AB]")
                }
              >
                {m.content}
              </div>
            ))}
            {loading && (
              <div className="flex gap-1 self-start rounded-2xl rounded-bl-sm border border-line bg-white px-4 py-3 dark:border-[#1B2840] dark:bg-[#0b1325]">
                <span className="h-2 w-2 animate-bounce rounded-full bg-muted" />
                <span className="h-2 w-2 animate-bounce rounded-full bg-muted" style={{ animationDelay: "0.15s" }} />
                <span className="h-2 w-2 animate-bounce rounded-full bg-muted" style={{ animationDelay: "0.3s" }} />
              </div>
            )}
            <div ref={endRef} />
          </div>

          {/* input */}
          <div className="flex gap-2 border-t border-line bg-white p-2.5 dark:border-[#1B2840] dark:bg-[#0b1325]">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && send()}
              placeholder="Ask a question..."
              className="flex-1 rounded-full border border-line bg-white px-4 py-2.5 text-sm text-navy outline-none focus:border-forest dark:border-[#1B2840] dark:bg-black dark:text-white"
            />
            <button
              onClick={send}
              disabled={loading || !input.trim()}
              className="rounded-full bg-gold px-5 text-sm font-bold text-navy hover:brightness-95 disabled:opacity-50"
            >
              Send
            </button>
          </div>
        </div>
      )}

      {!open && (
        <button
          onClick={() => setOpen(true)}
          className="ml-auto block rounded-full bg-gold px-6 py-3 font-bold text-navy shadow-xl hover:brightness-95"
        >
          💬 Ask about Hisani
        </button>
      )}
    </div>
  );
}
