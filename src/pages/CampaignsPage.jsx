import { useEffect, useState } from "react";
import { collection, query, where, onSnapshot } from "firebase/firestore";
import { db } from "../firebase";
import { useAuth } from "../context/AuthContext";
import CampaignRow from "../components/CampaignRow";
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
  const { user } = useAuth();
  const [selectedTab, setSelectedTab] = useState("Active");
  const [campaigns, setCampaigns] = useState([]);

  useEffect(() => {
    if (!user) return;

    const q = query(collection(db, "campaigns"), where("authorId", "==", user.uid));

    return onSnapshot(q, (snapshot) => {
      const time = (c) => c.createdAt?.seconds ?? Date.now() / 1000;
      setCampaigns(
        snapshot.docs
          .map((d) => ({ id: d.id, ...d.data() }))
          .sort((a, b) => time(b) - time(a))
      );
    });
  }, [user]);

  const percentOf = (c) => Math.round((c.raised / c.goal) * 100);

  const featured = campaigns.length
    ? campaigns.reduce((best, c) => (percentOf(c) > percentOf(best) ? c : best))
    : null;

  const others = campaigns.filter((c) => c.id !== featured?.id);


  return (
    <div className="min-h-screen bg-[#EEF5F1] dark:bg-black">
      <AppTopBar />

      <div className="mx-auto grid max-w-[1100px] gap-6 px-4 py-6 md:grid-cols-[200px_1fr]">
        <AppSidebar />

        <main className="text-[#0b1325] dark:text-[#E9F1EC]">
         <h1 className="text-4xl font-bold">Campaigns</h1>

          <CampaignTabs selected={selectedTab} onSelect={setSelectedTab} />

         <StatsStrip campaigns={campaigns} />  
{campaigns.length === 0 && (
  <p>You haven't started a campaign yet.</p>
)}

{featured && <AlmostThereBanner campaign={featured} />}

{others.length > 0 && (
  <section aria-label="Your campaigns">
    <h2>Your campaigns</h2>
    <p>Newest first</p>

    {others.map((campaign) => (
      <CampaignRow key={campaign.id} campaign={campaign} />
    ))}
  </section>
)}
        </main>
      </div>
    </div>
  );
}

export default CampaignsPage;