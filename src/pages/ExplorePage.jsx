import { useState } from "react";
import AppTopBar from "../components/AppTopBar";
import AppSidebar from "../components/AppSidebar";
import CategoryChips from "../components/CategoryChips";

import CampaignCard from "../components/CampaignCard";
const campaigns = [
  { id: 1, title: "Clean water for Turkana", charity: "Hope Springs", category: "Water", raised: 360000, goal: 500000, color: "#D3E5DC" },
  { id: 2, title: "School feeding programme", charity: "Mama's Hands Foundation", category: "Education", raised: 200000, goal: 500000, color: "#F7D98F" },
  { id: 3, title: "Tree planting in Kisumu", charity: "Kijani Youth", category: "Environment", raised: 110000, goal: 200000, color: "#A9CDBE" },
  { id: 4, title: "Books for Kibera", charity: "Mama's Hands Foundation", category: "Education", raised: 340000, goal: 500000, color: "#F7D98F" },
  { id: 5, title: "Mobile clinic outreach", charity: "Hope Springs", category: "Health", raised: 90000, goal: 300000, color: "#D3E5DC" },
  { id: 6, title: "Meals for families", charity: "Kijani Youth", category: "Food", raised: 170000, goal: 200000, color: "#A9CDBE" },
    { id: 7, title: "Borehole for Marsabit village", charity: "Hope Springs", category: "Water", raised: 280000, goal: 450000, color: "#A9CDBE" },
  { id: 8, title: "Laptops for rural schools", charity: "Mama's Hands Foundation", category: "Education", raised: 150000, goal: 400000, color: "#F7D98F" },
  { id: 9, title: "Free eye checkups in Kakamega", charity: "Hope Springs", category: "Health", raised: 60000, goal: 120000, color: "#D3E5DC" },
  { id: 10, title: "Mangrove restoration in Lamu", charity: "Kijani Youth", category: "Environment", raised: 95000, goal: 250000, color: "#A9CDBE" },
  { id: 11, title: "Weekly food packs in Mathare", charity: "Kijani Youth", category: "Food", raised: 120000, goal: 150000, color: "#F7D98F" },
  { id: 12, title: "Rainwater tanks for schools", charity: "Hope Springs", category: "Water", raised: 75000, goal: 300000, color: "#D3E5DC" },
  { id: 13, title: "Scholarships for girls", charity: "Mama's Hands Foundation", category: "Education", raised: 410000, goal: 600000, color: "#A9CDBE" },
  { id: 14, title: "Maternal health clinic", charity: "Hope Springs", category: "Health", raised: 220000, goal: 350000, color: "#F7D98F" },
  { id: 15, title: "Clean cookstoves for families", charity: "Kijani Youth", category: "Environment", raised: 45000, goal: 180000, color: "#D3E5DC" },
  { id: 16, title: "Community kitchen in Kibera", charity: "Mama's Hands Foundation", category: "Food", raised: 310000, goal: 400000, color: "#A9CDBE" },
];

function ExplorePage() {
const [selectedCategory, setSelectedCategory] = useState("All");

  const visibleCampaigns =
    selectedCategory === "All"
      ? campaigns
      : campaigns.filter((campaign) => campaign.category === selectedCategory);
    
  
  
      return (
    <div className="min-h-screen bg-[#EEF5F1] dark:bg-black">
      <AppTopBar />

      <div className="mx-auto grid max-w-[1100px] gap-6 px-4 py-6 md:grid-cols-[200px_1fr]">
        <AppSidebar />

        <main className="text-[#0b1325] dark:text-[#E9F1EC]">
      <h1 className="text-3xl font-bold">Explore causes</h1>


          <CategoryChips
            selected={selectedCategory}
            onSelect={setSelectedCategory}
          />


        <section aria-label="Campaigns" className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {visibleCampaigns.map((campaign) => (
              <CampaignCard key={campaign.id} campaign={campaign} />
            ))}
          </section>
        </main>
      </div>
    </div>
  );
}

export default ExplorePage;