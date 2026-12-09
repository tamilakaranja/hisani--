
import { useEffect, useState } from "react";
import { collection, onSnapshot } from "firebase/firestore";
import { db } from "../firebase";
import AppTopBar from "../components/AppTopBar";
import AppSidebar from "../components/AppSidebar";
import CategoryChips from "../components/CategoryChips";
import CampaignCard from "../components/CampaignCard";
import PersonCard from "../components/PersonCard";


function ExplorePage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
const [campaigns, setCampaigns] = useState([]);
const [search, setSearch] = useState("");
const [people, setPeople] = useState([]);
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
  return onSnapshot(collection(db, "users"), (snapshot) => {
    setPeople(snapshot.docs.map((d) => ({ id: d.id, ...d.data() })));
  });
}, []);
 const term = search.trim().toLowerCase();

const visibleCampaigns = campaigns.filter((campaign) => {
  const matchesCategory =
    selectedCategory === "All" || campaign.category === selectedCategory;
  const matchesSearch =
    !term ||
    campaign.title?.toLowerCase().includes(term) ||
    campaign.authorName?.toLowerCase().includes(term);
  return matchesCategory && matchesSearch;
});

const matchingPeople = term
  ? people.filter((person) => person.name?.toLowerCase().includes(term))
  : [];
  return (
    <div className="min-h-screen bg-[#EEF5F1] dark:bg-black">
      <AppTopBar />

      <div className="mx-auto grid max-w-[1100px] gap-6 px-4 py-6 md:grid-cols-[200px_1fr]">
        <AppSidebar />

        <main className="text-[#0b1325] dark:text-[#E9F1EC]">
          <h1 className="text-3xl font-bold">Explore causes</h1>
<input
  type="search"
  aria-label="Search people and campaigns"
  placeholder="Search people and campaigns"
  value={search}
  onChange={(e) => setSearch(e.target.value)}
  className="mt-4 w-full rounded-full border border-[#8FB0A0] bg-white px-5 py-3 text-[#0b1325] placeholder-gray-500 focus:border-[#f2b53a] focus:outline-none dark:border-[#2A3A55] dark:bg-black dark:text-[#E9F1EC] dark:placeholder-gray-400"
/>

{matchingPeople.length > 0 && (
  <section aria-label="People" className="mt-5">
    <h2 className="mb-3 text-xl font-bold">People</h2>
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {matchingPeople.map((person) => (
        <PersonCard key={person.id} person={person} />
      ))}
    </div>
  </section>
)}
          <CategoryChips
            selected={selectedCategory}
            onSelect={setSelectedCategory}
          />

          {visibleCampaigns.length === 0 ? (
            <p className="rounded-2xl border border-dashed border-[#8FB0A0] bg-white px-6 py-12 text-center dark:border-[#2A3A55] dark:bg-[#0b1325]">
 No accounts or campaigns found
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