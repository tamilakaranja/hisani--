const tabs = ["Active", "Following", "My campaigns"];

function CampaignTabs({ selected, onSelect }) {
  return (
    <div role="group" aria-label="Campaign views">
      {tabs.map((tab) => (
        <button
          key={tab}
          type="button"
          aria-pressed={selected === tab}
          onClick={() => onSelect(tab)}
        >
          {tab}
        </button>
      ))}
    </div>
  );
}

export default CampaignTabs;