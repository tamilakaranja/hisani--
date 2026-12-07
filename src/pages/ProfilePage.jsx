import { useState } from "react";
import AppTopBar from "../components/AppTopBar";
import AppSidebar from "../components/AppSidebar";

const startingPosts = [
  { id: 1, time: "2h", text: "Delivered school supplies to 40 children in Kibera today. Thank you all for the support.", pinned: true, likes: 24, comments: 6 },
  { id: 2, time: "Yesterday", type: "donation", title: "You donated KES 5,000", detail: "School feeding programme · Receipt sent" },
];

const donations = [
  { id: 1, who: "Mama's Hands Foundation", what: "School feeding programme", amount: "KES 5,000", when: "Yesterday" },
  { id: 2, who: "Hope Springs", what: "Clean water for Turkana", amount: "KES 2,000", when: "Last week" },
  { id: 3, who: "Kijani Youth", what: "Tree planting day", amount: "KES 1,000", when: "2 weeks ago" },
];

const following = [
  { id: 1, initials: "MH", name: "Mama's Hands Foundation", kind: "Charity" },
  { id: 2, initials: "HS", name: "Hope Springs", kind: "Charity" },
  { id: 3, initials: "KJ", name: "Kijani Youth", kind: "Charity" },
  { id: 4, initials: "JK", name: "Joy Kamau", kind: "Supporter" },
  { id: 5, initials: "DO", name: "Daniel Otieno", kind: "Supporter" },
];

function ProfilePage() {
  const [tab, setTab] = useState("posts");
  const [posts, setPosts] = useState(startingPosts);
  const [draft, setDraft] = useState("");

  function handlePost(e) {
    e.preventDefault();
    if (draft.trim() === "") return;
    const newPost = { id: Date.now(), time: "Just now", text: draft.trim(), likes: 0, comments: 0 };
    setPosts([newPost, ...posts]);
    setDraft("");
  }
  
  return (
    <div className="min-h-screen bg-[#EEF5F1] dark:bg-black">
      <AppTopBar />

      <div className="mx-auto grid max-w-[1180px] gap-6 px-4 py-6 md:grid-cols-[200px_1fr]">
        <AppSidebar />

        <main className="grid items-start gap-6 text-[#0b1325] lg:grid-cols-[1fr_300px] dark:text-[#E9F1EC]">
          <div className="flex min-w-0 flex-col gap-5"></div>