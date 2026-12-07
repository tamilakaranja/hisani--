import { useState } from "react";

const filters = ["All", "Charities", "Supporters"];

function ConversationList({ conversations, selectedId, onSelect }) {
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");

  const visible = conversations.filter((c) => {
    const matchesFilter = filter === "All" || c.group === filter;
    const matchesSearch = c.name.toLowerCase().includes(search.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
     <aside
      aria-label="Conversations"
      className="flex flex-col gap-1.5 overflow-y-auto border-b border-[#C4DACE] bg-[#F6FAF8] p-3.5 md:border-b-0 md:border-r dark:border-[#1B2840] dark:bg-[#0b1325]"
    >
      <input
        type="search"
        aria-label="Search messages"
        placeholder="Search messages"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="rounded-full border border-[#8FB0A0] bg-white px-4 py-2.5 text-[#0b1325] placeholder-gray-500 focus:border-[#f2b53a] focus:outline-none dark:border-[#2A3A55] dark:bg-black dark:text-[#E9F1EC] dark:placeholder-gray-400"
      />

      <div
        role="group"
        aria-label="Filter conversations"
        className="my-2 flex rounded-full bg-[#D3E5DC] p-1 dark:bg-[#16233B]"
      >
        {filters.map((name) => (
          <button
            key={name}
            type="button"
            aria-pressed={filter === name}
            onClick={() => setFilter(name)}
            className={`flex-1 rounded-full py-2 text-sm transition ${
              filter === name
                ? "bg-[#0b1325] font-bold text-white dark:bg-[#a9cdbe] dark:text-[#0b1325]"
                : "text-[#3E4B5C] dark:text-[#9FB5AB]"
            }`}
          >
            {name}
          </button>
        ))}
      </div>

      {visible.map((c) => {
        const isSelected = selectedId === c.id;

        return (
          <button
            key={c.id}
            type="button"
            aria-current={isSelected}
            onClick={() => onSelect(c.id)}
            className={`flex w-full items-center gap-3 rounded-2xl p-3 text-left transition ${
              isSelected
                ? "bg-[#0b1325] text-[#E9F1EC] dark:bg-[#16233B]"
                : "text-[#0b1325] hover:bg-[#D3E5DC] dark:text-[#E9F1EC] dark:hover:bg-[#16233B]"
            }`}
          >
            <div
              className={`relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full font-bold text-[#0b1325] ${
                c.group === "Charities" ? "bg-[#f2b53a]" : "bg-[#a9cdbe]"
              }`}
            >
              {c.initials}
              {c.online && (
                <>
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-px -right-px h-3.5 w-3.5 rounded-full border-2 border-[#F6FAF8] bg-[#2E9E6B] dark:border-[#0b1325]"
                  />
                  <span className="sr-only">online</span>
                </>
              )}
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex items-baseline justify-between gap-2">
                <b className="truncate text-[15px]">{c.name}</b>
                <small className="shrink-0 text-xs opacity-70">{c.time}</small>
              </div>
              <p className="truncate text-sm opacity-75">{c.preview}</p>
            </div>

            {c.unread > 0 && (
              <span className="rounded-full bg-[#f2b53a] px-2 py-0.5 text-xs font-bold text-[#0b1325]">
                {c.unread}
              </span>
            )}
          </button>
        );
      })}
    </aside>
  );
}

export default ConversationList;