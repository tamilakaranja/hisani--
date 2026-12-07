import AppTopBar from "../components/AppTopBar";
import AppSidebar from "../components/AppSidebar";
import ConversationList from "../components/ConversationList";
import ChatPanel from "../components/ChatPanel";
import { auth, db } from "../firebase";
import { sendMessage } from "../messageService";

import { useState, useEffect } from "react";
import { collection, query, orderBy, onSnapshot } from "firebase/firestore";


const conversations = [
  { id: 1, initials: "MH", name: "Mama's Hands", group: "Charities", time: "10:24", preview: "Yes, we will post it this week.", unread: 2, online: true },
  { id: 2, initials: "HS", name: "Hope Springs", group: "Charities", time: "9:02", preview: "New progress report is up", unread: 1, online: true },
  { id: 3, initials: "KJ", name: "Kijani Youth", group: "Charities", time: "Mon", preview: "Join our planting day", unread: 0, online: false },
  { id: 4, initials: "AW", name: "Amina Wanjiru", group: "Supporters", time: "Sun", preview: "See you in Kibera", unread: 0, online: false },
];


const startingMessages = {
  1: [
    { id: 1, from: "them", text: "Thank you for supporting our school campaign. Your gift fed 40 children this week." },
    { id: 2, from: "me", text: "Happy to help. Can I see the progress report?" },
    { id: 3, type: "donation", title: "You donated KES 5,000", detail: "School feeding programme · Receipt sent" },
    { id: 4, from: "them", text: "Yes, we will post it this week." },
  ],
  2: [{ id: 1, from: "them", text: "New progress report is up" }],
  3: [{ id: 1, from: "them", text: "Join our planting day" }],
  4: [{ id: 1, from: "them", text: "See you in Kibera" }],
};

function MessagesPage() {

     const [selectedId, setSelectedId] = useState(1);
const [messages, setMessages] = useState([]);
  const selected = conversations.find((c) => c.id === selectedId);

useEffect(() => {
  const q = query(
    collection(db, "conversations", String(selectedId), "messages"),
    orderBy("createdAt")
  );

  const unsubscribe = onSnapshot(q, (snapshot) => {
    const list = snapshot.docs.map((doc) => {
      const data = doc.data();
      return {
        id: doc.id,
        text: data.text,
        from: data.senderId === auth.currentUser?.uid ? "me" : "them",
      };
    });
    setMessages(list);
  });

  return unsubscribe;
}, [selectedId]);


function handleSend(text) {
  if (auth.currentUser) {
    sendMessage(String(selectedId), auth.currentUser.uid, text);
  }
}

  return (
    <div className="min-h-screen bg-[#EEF5F1] dark:bg-black">
      <AppTopBar />

      <div className="mx-auto grid max-w-[1180px] gap-6 px-4 py-6 md:grid-cols-[200px_1fr]">
        <AppSidebar />

        <main className="text-[#0b1325] dark:text-[#E9F1EC]">
    <h1 className="mb-4 text-4xl font-bold">Messages</h1>

         <div className="grid overflow-hidden rounded-[28px] border border-[#C4DACE] bg-white md:h-[760px] md:grid-cols-[320px_1fr] dark:border-[#1B2840] dark:bg-[#0b1325]">
  <ConversationList
              conversations={conversations}
              selectedId={selectedId}
              onSelect={setSelectedId}
            />
        
          <ChatPanel
              chat={selected}
              messages={allMessages[selectedId]}
              onSend={handleSend}
            />
        
      </div>
      </main>
    </div>
    </div>
  );
}

export default MessagesPage;