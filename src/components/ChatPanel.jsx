import { useState } from "react";
import { Link } from "react-router-dom";

const quickReplies = ["Send me the report", "How can I help more?", "Share this campaign"];

function ChatPanel({ chat, messages, onSend }) {
  const [text, setText] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    if (text.trim() === "") return;
    onSend(text.trim());
    setText("");
  }

  
  return (
    <section aria-label="Chat" className="flex min-h-0 flex-col">
      <header className="flex items-center gap-3 bg-[#0b1325] px-5 py-4 text-white">
        <Link to={`/profile/${chat.otherId}`} className="shrink-0">
        <div className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#f2b53a] font-bold text-[#0b1325]">
            
          {chat.photoURL ? (
  <img
    src={chat.photoURL}
    alt={chat.name}
    className="h-full w-full rounded-full object-cover"
  />
) : (
  chat.initials
)}
          {chat.online && (
            <span
              aria-hidden="true"
              className="absolute -bottom-px -right-px h-3.5 w-3.5 rounded-full border-2 border-[#0b1325] bg-[#2E9E6B]"
            />
          )}
        </div>
        </Link>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="truncate font-serif text-xl font-bold">
              <Link to={`/profile/${chat.otherId}`}>{chat.name}</Link>
            </h2>
            {chat.group === "Charities" && (
              <span className="rounded-full bg-[#f2b53a] px-2.5 py-0.5 text-xs font-bold text-[#0b1325]">
                Verified
              </span>
            )}
          </div>
          <p className="text-sm text-white/70">{chat.online ? "Active now" : "Offline"}</p>
        </div>

        {chat.campaign && (
          <button
            type="button"
            className="hidden rounded-full border border-white/70 px-5 py-2 text-sm font-bold hover:bg-white/10 sm:block"
          >
            View campaign
          </button>
        )}
      </header>

      
      {chat.campaign && (
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 bg-[#F7DA8E] px-5 py-3 text-[#0b1325]">
          <b>{chat.campaign.name}</b>
          <div className="h-2 w-24 overflow-hidden rounded-full bg-white/60">
            <div
              className="h-full bg-[#0b1325]"
              style={{ width: `${chat.campaign.percent}%` }}
            />
          </div>
          <span className="flex-1 text-sm">
            {chat.campaign.percent}% · KES {chat.campaign.raised} of {chat.campaign.goal}
          </span>
          <button
            type="button"
            className="rounded-full bg-[#f2b53a] px-6 py-2 text-sm font-bold hover:brightness-95"
          >
            Donate
          </button>
        </div>
      )}

      
      <div className="flex flex-1 flex-col gap-3 overflow-y-auto bg-white px-5 py-5 dark:bg-[#0b1325]">
        <span className="mx-auto rounded-full bg-[#D3E5DC] px-3 py-1 text-xs text-[#3E4B5C] dark:bg-[#16233B] dark:text-[#9FB5AB]">
          Today
        </span>

        {messages.map((m) => {
          if (m.type === "donation") {
            return (
              <div
                key={m.id}
                className="ml-auto flex max-w-[85%] items-center gap-3 rounded-2xl border-2 border-[#A9CDBE] bg-white p-3 text-[#0b1325] dark:bg-[#0b1325] dark:text-[#E9F1EC]"
              >
                <span
                  aria-hidden="true"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#A9CDBE] font-bold"
                >
                  ✓
                </span>
                <div>
                  <b>{m.title}</b>
                  <p className="text-sm opacity-75">{m.detail}</p>
                </div>
              </div>
            );
          }

          const mine = m.from === "me";
          return (
            <p
              key={m.id}
              className={`max-w-[80%] rounded-3xl px-5 py-3 ${
                mine
                  ? "ml-auto bg-[#0b1325] text-white dark:bg-[#a9cdbe] dark:text-[#0b1325]"
                  : "bg-[#EEF5F1] text-[#0b1325] dark:bg-[#16233B] dark:text-[#E9F1EC]"
              }`}
            >
              {m.text}
            </p>
          );
        })}
      </div>
      
      <div className="flex flex-wrap gap-2 bg-white px-5 pb-3 dark:bg-[#0b1325]">
        {quickReplies.map((q) => (
          <button
            key={q}
            type="button"
            onClick={() => onSend(q)}
            className="rounded-full border border-[#8FB0A0] px-4 py-2 text-sm text-[#0b1325] hover:bg-[#D3E5DC] dark:border-[#2A3A55] dark:text-[#E9F1EC] dark:hover:bg-[#16233B]"
          >
            {q}
          </button>
        ))}
      </div>

      <form
        onSubmit={handleSubmit}
        className="flex items-center gap-3 border-t border-[#C4DACE] bg-white p-4 dark:border-[#1B2840] dark:bg-[#0b1325]"
      >
        <button
          type="button"
          aria-label="Attach a file"
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#8FB0A0] text-[#0b1325] dark:border-[#2A3A55] dark:text-[#E9F1EC]"
        >
          📎
        </button>
        <input
          type="text"
          aria-label="Write a message"
          placeholder="Write a message"
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="min-w-0 flex-1 rounded-full border border-[#8FB0A0] bg-white px-5 py-3 text-[#0b1325] placeholder-gray-500 focus:border-[#f2b53a] focus:outline-none dark:border-[#2A3A55] dark:bg-black dark:text-[#E9F1EC]"
        />
        <button
          type="submit"
          aria-label="Send message"
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#f2b53a] text-lg font-bold text-[#0b1325] hover:brightness-95"
        >
          →
        </button>
      </form>
    </section>
  );
}

export default ChatPanel;
