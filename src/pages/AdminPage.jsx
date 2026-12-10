import { useEffect, useState } from "react";
import { collection, doc, getDoc, onSnapshot, query, updateDoc, where } from "firebase/firestore";
import { db } from "../firebase";
import { useAuth } from "../context/AuthContext";

function RequestCard({ campaign }) {
  const [details, setDetails] = useState(null);

  useEffect(() => {
    getDoc(doc(db, "campaignRequests", campaign.id)).then((snap) => setDetails(snap.data()));
  }, [campaign.id]);

  const setStatus = (status) => updateDoc(doc(db, "campaigns", campaign.id), { status });

  async function askForMore() {
    const note = prompt("What else do you need?");
    if (!note) return;
    await updateDoc(doc(db, "campaignRequests", campaign.id), { adminNote: note });
    await setStatus("needs_info");
  }

  return (
    <article>
      <h2>{campaign.title}</h2>
      <p>{campaign.story}</p>
      <p>Goal: KES {campaign.goal}</p>
      <p>Status: {campaign.status}</p>

      {details && (
        <>
          <p>Organisation: {details.fullName}</p>
          <p>M-Pesa: {details.phone}</p>
          <p>Reason: {details.reason}</p>
          <a href={details.social} target="_blank" rel="noreferrer">View social media</a>
          <a href={details.proof} download="proof">Download document</a>
          <div>
            {details.photos?.map((url) => (
              <img key={url} src={url} alt="Submitted proof" width="120" />
            ))}
          </div>
        </>
      )}

      <button onClick={() => setStatus("approved")}>Approve</button>
      <button onClick={askForMore}>Ask for more</button>
      <button onClick={() => setStatus("rejected")}>Reject</button>
    </article>
  );
}

function AdminPage() {
  const { user } = useAuth();
  const [isAdmin, setIsAdmin] = useState(false);
  const [requests, setRequests] = useState([]);

  useEffect(() => {
    if (!user) return;
    return onSnapshot(doc(db, "users", user.uid), (snap) => setIsAdmin(snap.data()?.role === "admin"));
  }, [user]);

  useEffect(() => {
    if (!isAdmin) return;
    const waiting = query(collection(db, "campaigns"), where("status", "in", ["pending", "needs_info"]));
    return onSnapshot(waiting, (snapshot) =>
      setRequests(snapshot.docs.map((d) => ({ id: d.id, ...d.data() })))
    );
  }, [isAdmin]);

  if (!isAdmin) return <p>Admins only.</p>;

  return (
    <main>
      <h1>Campaign requests</h1>
      {requests.length === 0 && <p>No requests waiting.</p>}
      {requests.map((campaign) => (
        <RequestCard key={campaign.id} campaign={campaign} />
      ))}
    </main>
  );
}

export default AdminPage;