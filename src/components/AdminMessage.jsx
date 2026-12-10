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
    <aside>
      <h2>Hisani needs more info for "{campaign.title}"</h2>
      <p>{note}</p>
    </aside>
  );
}

export default AdminMessage;