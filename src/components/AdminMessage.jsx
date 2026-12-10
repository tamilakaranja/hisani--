import { useEffect, useState } from "react";
import { doc, onSnapshot } from "firebase/firestore";
import { db } from "../firebase";

function AdminMessage({ campaign }) {
  const [note, setNote] = useState("");

  useEffect(() => {
    if (campaign.status !== "needs_info") return;
    return onSnapshot(doc(db, "campaignRequests", campaign.id), (snap) =>
      setNote(snap.data()?.adminNote || "")
    );
  }, [campaign.id, campaign.status]);

  if (campaign.status !== "needs_info") return null;

    return (
    <aside className="my-4 rounded-3xl border-2 border-[#f2b53a] bg-[#F7D98F] p-5 text-[#0b1325]">
      <h2 className="text-lg font-extrabold">Hisani needs more info for "{campaign.title}"</h2>
      <p className="mt-2 rounded-2xl bg-white/70 p-3 font-semibold">{note}</p>
    </aside>
  );
}

export default AdminMessage;