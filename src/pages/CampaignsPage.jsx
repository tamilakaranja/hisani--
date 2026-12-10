import { useEffect, useState } from "react";
import { collection, doc, onSnapshot } from "firebase/firestore";
import { db } from "../firebase";
import { useAuth } from "../context/AuthContext";
import CampaignRow from "../components/CampaignRow";
import AppTopBar from "../components/AppTopBar";
import AppSidebar from "../components/AppSidebar";
import CampaignTabs from "../components/CampaignTabs";
import AdminMessage from "../components/AdminMessage";

import AlmostThereBanner from "../components/AlmostThereBanner";



function CampaignsPage() {
  const { user } = useAuth();
  const [selectedTab, setSelectedTab] = useState("Active");
  const [campaigns, setCampaigns] = useState([]);
  const [following, setFollowing] = useState([]);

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

useEffect(() => {
  if (!user) return;

  return onSnapshot(doc(db, "users", user.uid), (snap) => {
    setFollowing(snap.data()?.following || []);
  });
}, [user]);

   const percentOf = (c) => Math.round((c.raised / c.goal) * 100);

  const statusTabs = { Pending: "pending", Approved: "approved", Rejected: "rejected", Questions: "needs_info" };
  const status = statusTabs[selectedTab];
  const isMine = selectedTab === "My campaigns" || Boolean(status);

  const visibleCampaigns = campaigns.filter((c) => {
    if (isMine) {
  if (c.authorId !== user?.uid) return false;
  if (status) return c.status === status;
  return c.status === "approved" && c.raised < c.goal;
}
    if (c.status !== "approved") return false;
    if (selectedTab === "Following") return following.includes(c.authorId);
    return c.raised < c.goal;
  });

  const featured = !status && visibleCampaigns.length
    ? visibleCampaigns.reduce((best, c) => (percentOf(c) > percentOf(best) ? c : best))
    : null;

  const others = visibleCampaigns.filter((c) => c.id !== featured?.id);

  return (
    <div className="min-h-screen bg-[#EEF5F1] dark:bg-black">
      <AppTopBar />

      <div className="mx-auto grid max-w-[1100px] gap-6 px-4 py-6 md:grid-cols-[200px_1fr]">
        <AppSidebar />

        <main className="text-[#0b1325] dark:text-[#E9F1EC]">
          <h1 className="text-4xl font-bold">Campaigns</h1>

          <CampaignTabs selected={selectedTab} onSelect={setSelectedTab} />

          {status && visibleCampaigns.map((c) => <AdminMessage key={c.id} campaign={c} />)}

          {visibleCampaigns.length === 0 && <p>No campaigns here yet.</p>}

          {featured && <AlmostThereBanner campaign={featured} showActions={isMine} />}

          {others.length > 0 && (
            <section aria-label="Campaigns">
              {others.map((campaign) => (
                <CampaignRow key={campaign.id} campaign={campaign} showActions={isMine} />
              ))}
            </section>
          )}
        </main>
      </div>
    </div>
  );
}

export default CampaignsPage;