import { useState } from "react";
import AppTopBar from "../components/AppTopBar";
import AppSidebar from "../components/AppSidebar";
import CampaignTabs from "../components/CampaignTabs";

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

          <p>Showing: {selectedTab}</p>
        </main>
      </div>
    </div>
  );
}

export default CampaignsPage;