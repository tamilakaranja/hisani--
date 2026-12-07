const tabs = ["Active", "Following", "My campaigns"];

function CampaignTabs({ selected, onSelect }) {
  return (
       <div
      role="group"
      aria-label="Campaign views"
      className="mb-6 mt-4 flex gap-7 border-b border-[#C4DACE] dark:border-[#1B2840]"
    >
      {tabs.map((tab) => {
        const isSelected = selected === tab;

        return (
          <button
            key={tab}
            type="button"
            aria-pressed={isSelected}
            onClick={() => onSelect(tab)}
            className={`-mb-px border-b-[3px] py-2.5 text-base transition ${
              isSelected
                ? "border-[#f2b53a] font-bold text-[#0b1325] dark:text-[#E9F1EC]"
                : "border-transparent text-[#3E4B5C] hover:text-[#0b1325] dark:text-[#9FB5AB] dark:hover:text-[#E9F1EC]"
            }`}
          >
          {tab}
        </button>
        );
       })}
    </div>
  );
}

export default CampaignTabs;