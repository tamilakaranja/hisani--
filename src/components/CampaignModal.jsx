import { useEffect, useRef, useState } from "react";

const categories = [
  { name: "Education", emoji: "📚" },
  { name: "Water", emoji: "💧" },
  { name: "Health", emoji: "🩺" },
  { name: "Environment", emoji: "🌱" },
  { name: "Food", emoji: "🍲" },
  { name: "Other", emoji: "✨" },
];

function CampaignModal({ onClose }) {
  const [category, setCategory] = useState("");
  const dialogRef = useRef(null);

  useEffect(() => {
    if (!dialogRef.current.open) dialogRef.current.showModal();
  }, []);

  function handleSubmit(event) {
    event.preventDefault(); // saving comes later
  }

  return (
    <dialog ref={dialogRef} onClose={onClose} aria-labelledby="modal-title">
      <header>
        <h2 id="modal-title">Start something good 💛</h2>
        <button type="button" onClick={onClose} aria-label="Close">✕</button>
      </header>

      <form onSubmit={handleSubmit}>
        <label htmlFor="title">Give it a catchy title</label>
        <input id="title" name="title" type="text" required />

        <fieldset>
          <legend>Pick a category</legend>
          {categories.map((item) => (
            <label key={item.name}>
              <input
                type="radio"
                name="category"
                value={item.name}
                checked={category === item.name}
                onChange={() => setCategory(item.name)}
                required
              />
              <span>{item.emoji}</span>
              <span>{item.name}</span>
            </label>
          ))}
        </fieldset>

        {category === "Other" && (
          <>
            <label htmlFor="otherCategory">Tell us your category</label>
            <input id="otherCategory" name="otherCategory" type="text" required />
          </>
        )}

        <label htmlFor="goal">Your goal (KES)</label>
        <input id="goal" name="goal" type="number" min="1" required />

        <label htmlFor="story">Your story</label>
        <textarea id="story" name="story" rows="5" required />

        <button type="submit">Launch campaign 🚀</button>
      </form>
    </dialog>
  );
}

export default CampaignModal;