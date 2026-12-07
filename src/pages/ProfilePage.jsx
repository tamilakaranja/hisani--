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