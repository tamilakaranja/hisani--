import { useState } from "react";
import AppTopBar from "../components/AppTopBar";
import AppSidebar from "../components/AppSidebar";
import CampaignTabs from "../components/CampaignTabs";
import StatsStrip from "../components/StatsStrip";
import AlmostThereBanner from "../components/AlmostThereBanner";

const campaigns = [
  { id: 1, title: "Meals for families", charity: "Kijani Youth", raised: 170000, goal: 200000, daysLeft: 3, donors: 142 },
  { id: 2, title: "Clean water for Turkana", charity: "Hope Springs", raised: 360000, goal: 500000, daysLeft: 8, donors: 214 },
  { id: 3, title: "Tree planting in Kisumu", charity: "Kijani Youth", raised: 110000, goal: 200000, daysLeft: 14, donors: 96 },
  { id: 4, title: "Books for Kibera", charity: "Mama's Hands Foundation", raised: 340000, goal: 500000, daysLeft: 21, donors: 305 },
  { id: 5, title: "School feeding programme", charity: "Mama's Hands Foundation", raised: 200000, goal: 500000, daysLeft: 30, donors: 128 },
];

function CampaignsPage() {
  const [selectedTab, setSelectedTab] = useState("Active");

  return (
    <div className="min-h-screen bg-[#EEF5F1] dark:bg-black">
      <AppTopBar />

      <div className="mx-auto grid max-w-[1100px] gap-6 px-4 py-6 md:grid-cols-[200px_1fr]">
        <AppSidebar />

        <main className="text-[#0b1325] dark:text-[#E9F1EC]">
         <h1 className="text-4xl font-bold">Campaigns</h1>

          <CampaignTabs selected={selectedTab} onSelect={setSelectedTab} />

         <StatsStrip campaigns={campaigns} />  
         <AlmostThereBanner campaigns={campaigns} />
        </main>
      </div>
    </div>
  );
}

export default CampaignsPage;