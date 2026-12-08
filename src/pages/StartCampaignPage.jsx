import AppTopBar from "../components/AppTopBar";
import AppSidebar from "../components/AppSidebar";

const categories = ["Education", "Water", "Health", "Environment", "Food"];

function StartCampaignPage() {
  function handleSubmit(event) {
    event.preventDefault(); // saving comes later
  }

  return (
    <div>
      <AppTopBar />

      <div>
        <AppSidebar />

        <main>
          <h1>Start a campaign</h1>

          <form onSubmit={handleSubmit}>
            <label htmlFor="title">Campaign title</label>
            <input id="title" name="title" type="text" required />

            <label htmlFor="category">Category</label>
            <select id="category" name="category" required>
              <option value="">Choose a category</option>
              {categories.map((category) => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>

            <label htmlFor="goal">Goal (KES)</label>
            <input id="goal" name="goal" type="number" min="1" required />

            <label htmlFor="story">Your story</label>
            <textarea id="story" name="story" rows="5" required />

            <button type="submit">Create campaign</button>
          </form>
        </main>
      </div>
    </div>
  );
}

export default StartCampaignPage;