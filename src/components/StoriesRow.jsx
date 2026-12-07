const stories = [
  { id: 0, initials: "+", name: "Your story" },
  { id: 1, initials: "AW", name: "Maxwell" },
  { id: 2, initials: "MH", name: "Mama's Hands" },
  { id: 3, initials: "KJ", name: "Kijani" },
  { id: 4, initials: "HS", name: "Hope Springs" },
];

function StoriesRow() {
  return (
    <section
      aria-label="Stories"
    className="flex gap-6 overflow-x-auto rounded-3xl border border-[#C4DACE] bg-white px-6 py-5 dark:border-[#1B2840] dark:bg-[#0b1325]"
    >
      {stories.map((story) => (
        <button
          key={story.id}
          type="button"
          className="w-[84px] shrink-0 text-center"
        >
          <div className="mx-auto mb-1.5 h-[72px] w-[72px] rounded-full border-[3px] border-[#f2b53a] p-[3px]">
          <div className="flex h-full w-full items-center justify-center rounded-full bg-[#0b1325] font-bold text-white dark:bg-[#a9cdbe] dark:text-[#0b1325]">
              {story.initials}
            </div>
          </div>
        <span className="block truncate text-[13px] text-[#3E4B5C] dark:text-[#9FB5AB]">
            {story.name}
          </span>
        </button>
      ))}
    </section>
  );
}

export default StoriesRow;