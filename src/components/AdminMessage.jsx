import { useEffect, useState } from "react";
import { doc, onSnapshot } from "firebase/firestore";
import { db } from "../firebase";
import ReplyBox from "./ReplyBox";

const messages = {
  pending: { text: "is waiting for review ⏳", color: "bg-[#C4DACE]" },
  approved: { text: "was approved 🎉", color: "bg-[#A9CDBE]" },
  rejected: { text: "was rejected ❌", color: "bg-red-200" },
  needs_info: { text: "needs more info", color: "bg-[#F7D98F]" },
};

function AdminMessage({ campaign }) {
  const [note, setNote] = useState("");

  useEffect(() => {
    return onSnapshot(doc(db, "campaignRequests", campaign.id), (snap) =>
      setNote(snap.data()?.adminNote || "")
    );
  }, [campaign.id]);

  const message = messages[campaign.status];
  if (!message) return null;

  return (
    <aside className={`my-4 rounded-3xl p-5 text-[#0b1325] ${message.color}`}>
      <h2 className="text-lg font-extrabold">"{campaign.title}" {message.text}</h2>

      {campaign.status === "needs_info" && (
        <>
          <p className="mt-2 rounded-2xl bg-white/70 p-3 font-semibold">{note}</p>
          <ReplyBox campaignId={campaign.id} />
        </>
      )}
    </aside>
  );
}

export default AdminMessage;