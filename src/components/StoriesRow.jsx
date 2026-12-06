const stories = [
  { id: 0, initials: "+", name: "Your story" },
  { id: 1, initials: "AW", name: "Amina" },
  { id: 2, initials: "MH", name: "Mama's Hands" },
  { id: 3, initials: "KJ", name: "Kijani" },
  { id: 4, initials: "HS", name: "Hope Springs" },
];

function StoriesRow() {
  return (
    <section aria-label="Stories">
      {stories.map((story) => (
        <button key={story.id} type="button">
          <div>
            <div>{story.initials}</div>
          </div>
          <span>{story.name}</span>
        </button>
      ))}
    </section>
  );
}

export default StoriesRow;