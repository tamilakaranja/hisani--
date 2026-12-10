const groups = {
  Discover: ["Active", "Following"],
  "Your campaigns": ["My campaigns", "Pending", "Approved", "Rejected", "Questions"],
};

function CampaignTabs({ selected, onSelect }) {
  return (
    <nav aria-label="Campaign filters" className="my-5 flex flex-col gap-4 rounded-3xl bg-white p-5 shadow-sm dark:bg-[#0b1325]">
      {Object.entries(groups).map(([title, tabs]) => (
        <div key={title}>
          <h2 className="mb-2 text-sm font-bold opacity-70">{title}</h2>
          <div className="flex flex-wrap gap-2">
            {tabs.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => onSelect(tab)}
                aria-pressed={selected === tab}
                className={`rounded-full border-2 px-4 py-2 text-sm font-bold transition ${
                  selected === tab
                    ? "border-[#f2b53a] bg-[#f2b53a] text-[#0b1325]"
                    : "border-[#C4DACE] hover:border-[#f2b53a] dark:border-[#2A3A55]"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      ))}
    </nav>
  );
}

export default CampaignTabs;