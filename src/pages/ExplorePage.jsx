
import { useEffect, useState } from "react";
import { collection, onSnapshot } from "firebase/firestore";
import { db } from "../firebase";
import AppTopBar from "../components/AppTopBar";
import AppSidebar from "../components/AppSidebar";
import CategoryChips from "../components/CategoryChips";
import CampaignCard from "../components/CampaignCard";



function ExplorePage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
const [campaigns, setCampaigns] = useState([]);

useEffect(() => {
  return onSnapshot(collection(db, "campaigns"), (snapshot) => {
    const time = (c) => c.createdAt?.seconds ?? Date.now() / 1000;
    setCampaigns(
      snapshot.docs
        .map((d) => ({ id: d.id, ...d.data() }))
        .sort((a, b) => time(b) - time(a))
    );
  });
}, []);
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

          {visibleCampaigns.length === 0 ? (
            <p className="rounded-2xl border border-dashed border-[#8FB0A0] bg-white px-6 py-12 text-center dark:border-[#2A3A55] dark:bg-[#0b1325]">
  No campaigns yet.
</p>
          ) : (
            <section aria-label="Campaigns" className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {visibleCampaigns.map((campaign) => (
                <CampaignCard key={campaign.id} campaign={campaign} />
              ))}
            </section>
          )}
        </main>
      </div>
    </div>
  );
}

export default ExplorePage;