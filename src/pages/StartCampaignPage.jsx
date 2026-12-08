import { useState } from "react";
import AppTopBar from "../components/AppTopBar";
import AppSidebar from "../components/AppSidebar";

const categories = [
  { name: "Education"},
  { name: "Water"},
  { name: "Health" },
  { name: "Environment"},
  { name: "Food"},
  { name: "Other"},
];

function StartCampaignPage() {
  const [category, setCategory] = useState("");

  function handleSubmit(event) {
    event.preventDefault(); 
  }
 
  return (
    <div>
      <AppTopBar />

      <div>
        <AppSidebar />

        <main>
          <header>
            <h1>Start something good </h1>
            <p>Tell us your idea and rally people around it.</p>
          </header>

          <form onSubmit={handleSubmit}>
            <label htmlFor="title">Give it a catchy title</label>
            <input id="title" name="title" type="text" placeholder="e.g. Books for Kibera" required />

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
            <input id="goal" name="goal" type="number" min="1" placeholder="50000" required />

            <label htmlFor="story">Your story</label>
            <textarea id="story" name="story" rows="5" placeholder="Who will this help, and how?" required />

            <button type="submit">Launch campaign 🚀</button>
          </form>
        </main>
      </div>
    </div>
  );
}

export default StartCampaignPage;