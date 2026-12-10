import { useState, useEffect } from "react";
import AppTopBar from "../components/AppTopBar";
import AppSidebar from "../components/AppSidebar";
import ConversationList from "../components/ConversationList";
import ChatPanel from "../components/ChatPanel";
import { useAuth } from "../context/AuthContext";

import { db } from "../firebase";

import {
  subscribeToChats,
  subscribeToMessages,
  sendMessage,
  markChatRead,
} from "../utils/messages";
import { useLocation } from "react-router-dom";
import { doc, onSnapshot, setDoc, serverTimestamp } from "firebase/firestore";

function getInitials(name = "") {
  return (
    name
      .trim()
      .split(" ")
      .map((word) => word[0])
      .slice(0, 2)
      .join("")
      .toUpperCase() || "?"
  );
}

function formatTime(timestamp) {
  if (!timestamp) return "";
  return timestamp
    .toDate()
    .toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

function MessagesPage() {
  const { user } = useAuth();
  const [chats, setChats] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const [messages, setMessages] = useState([]);
  const [profiles, setProfiles] = useState({});
  const { state } = useLocation();
const [loaded, setLoaded] = useState(false);

  // Live list of my chats
 // Live list of my chats
useEffect(() => {
  if (!user) return;
  return subscribeToChats(user.uid, (list) => {
    setChats(list);
    setLoaded(true);
  });
}, [user]);

// Open the chat with the person whose Message button I clicked
useEffect(() => {
  const otherId = state?.userId;
  if (!otherId || !loaded) return;

  const existing = chats.find((c) => c.members.includes(otherId));
  if (existing) {
    setSelectedId(existing.id);
    return;
  }

  const chatId = [user.uid, otherId].sort().join("_");
  setDoc(doc(db, "chats", chatId), {
    members: [user.uid, otherId],
    memberNames: { [user.uid]: user.displayName || "Hisani member" },
    lastMessage: "",
    updatedAt: serverTimestamp(),
  })
    .then(() => setSelectedId(chatId))
    .catch((error) => console.error(error));
}, [state?.userId, loaded]);
// Live profile (name + photo) of the person on the other side of each chat
const otherIdsKey = chats
  .map((c) => c.members.find((m) => m !== user?.uid))
  .filter(Boolean)
  .join(",");

useEffect(() => {
  if (!otherIdsKey) return;

  const unsubs = otherIdsKey.split(",").map((id) =>
    onSnapshot(doc(db, "users", id), (snap) => {
      setProfiles((prev) => ({ ...prev, [id]: snap.data() || {} }));
    })
  );

  return () => unsubs.forEach((unsub) => unsub());
}, [otherIdsKey]);
  // Turn each chat into the shape ConversationList expects
  const conversations = chats.map((chat) => {
    const otherId = chat.members.find((m) => m !== user?.uid);
  const profile = profiles[otherId];
const otherName =
  profile?.name || chat.memberNames?.[otherId] || "Hisani member";
return {
  photoURL: profile?.photoURL || "",
      id: chat.id,
      initials: getInitials(otherName),
      name: otherName,
      group: "Supporters",
      time: formatTime(chat.updatedAt),
      preview: chat.lastMessage || "",
      unread: chat.unread?.[user?.uid] || 0,
      otherId,
      online: false,
    };
  });

  const activeId = selectedId;
const firstId = chats[0]?.id;

useEffect(() => {
  if (!selectedId && !state?.userId && firstId) setSelectedId(firstId);
}, [selectedId, firstId, state?.userId]);
  const selected = conversations.find((c) => c.id === activeId);

  // Live messages for the open chat
  useEffect(() => {
    setMessages([]);
    if (!activeId) return;
    return subscribeToMessages(activeId, (list) => {
      setMessages(
        list.map((m) =>
          m.type === "profile"
            ? {
                id: m.id,
                type: "donation",
                title: "Profile shared",
                detail: `${m.sharedProfileName}'s profile`,
              }
            : {
                id: m.id,
                text: m.text,
                from: m.senderId === user?.uid ? "me" : "them",
              }
        )
      );
    });
  }, [activeId, user]);
    useEffect(() => {
    if (selectedId) markChatRead(selectedId);
  }, [selectedId, messages.length]);

  function handleSend(text) {
    if (activeId && selected) sendMessage(activeId, text, selected.otherId);
  }

  return (
    <div className="min-h-screen bg-[#EEF5F1] dark:bg-black">
      <AppTopBar />

      <div className="mx-auto grid max-w-[1180px] gap-6 px-4 py-6 md:grid-cols-[200px_1fr]">
        <AppSidebar />

        <main className="text-[#0b1325] dark:text-[#E9F1EC]">
          <h1 className="mb-4 text-4xl font-bold">Messages</h1>

          {conversations.length === 0 ? (
            <p className="rounded-[28px] border border-[#C4DACE] bg-white p-10 text-center text-[#3E4B5C] dark:border-[#1B2840] dark:bg-[#0b1325] dark:text-[#9FB5AB]">
              No messages yet. Share a profile to start a conversation.
            </p>
          ) : (
            <div className="grid overflow-hidden rounded-[28px] border border-[#C4DACE] bg-white md:h-[760px] md:grid-cols-[320px_1fr] dark:border-[#1B2840] dark:bg-[#0b1325]">
              <ConversationList
                conversations={conversations}
                selectedId={activeId}
                onSelect={setSelectedId}
              />

             {selected ? (
  <ChatPanel key={activeId} chat={selected} messages={messages} onSend={handleSend} />
) : (
  <p className="p-10 text-center">Pick a chat to start.</p>
)}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

export default MessagesPage;