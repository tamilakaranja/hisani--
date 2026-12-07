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
    <aside aria-label="Conversations">
      <input
        type="search"
        aria-label="Search messages"
        placeholder="Search messages"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div role="group" aria-label="Filter conversations">
        {filters.map((name) => (
          <button
            key={name}
            type="button"
            aria-pressed={filter === name}
            onClick={() => setFilter(name)}
          >
            {name}
          </button>
        ))}
      </div>

      {visible.map((c) => (
        <button
          key={c.id}
          type="button"
          aria-current={selectedId === c.id}
          onClick={() => onSelect(c.id)}
        >
          <div>
            {c.initials}
            {c.online && <span>online</span>}
          </div>

          <div>
            <b>{c.name}</b>
            <small>{c.time}</small>
            <p>{c.preview}</p>
          </div>

          {c.unread > 0 && <span>{c.unread}</span>}
        </button>
      ))}
    </aside>
  );
}

export default ConversationList;