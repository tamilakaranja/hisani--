import { useEffect, useState } from "react";
import { collection, doc, getDoc, onSnapshot, query, updateDoc, where } from "firebase/firestore";
import { db } from "../firebase";
import { useAuth } from "../context/AuthContext";

const button = "rounded-full px-5 py-2 font-extrabold transition hover:opacity-80";
const link = "rounded-full border-2 border-[#A9CDBE] px-4 py-2 font-bold";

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
    <article className="flex flex-col gap-3 rounded-3xl bg-white p-6 shadow-md dark:bg-[#0b1325]">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-2xl font-extrabold">{campaign.title}</h2>
        <p className="rounded-full bg-[#F7D98F] px-3 py-1 text-sm font-bold text-[#0b1325]">{campaign.status}</p>
      </div>
      <p>{campaign.story}</p>
      <p className="font-bold">Goal: KES {campaign.goal?.toLocaleString()}</p>

      {details && (
        <>
          <p>Organisation: {details.fullName}</p>
          <p>M-Pesa: {details.phone}</p>
          <p>Reason: {details.reason}</p>
          <div className="flex flex-wrap gap-3">
            <a href={details.social} target="_blank" rel="noreferrer" className={link}>View social media</a>
            <a href={details.proof} download="proof" className={link}>Download document</a>
          </div>
          <div className="grid grid-cols-3 gap-2 sm:grid-cols-5">
            {details.photos?.map((url) => (
              <a key={url} href={url} target="_blank" rel="noreferrer">
                <img src={url} alt="Submitted proof" className="aspect-square w-full rounded-xl object-cover" />
              </a>
            ))}
          </div>
        </>
      )}

      <div className="flex flex-wrap gap-3 pt-2">
        <button onClick={() => setStatus("approved")} className={`${button} bg-[#A9CDBE] text-[#0b1325]`}>Approve</button>
        <button onClick={askForMore} className={`${button} bg-[#f2b53a] text-[#0b1325]`}>Ask for more</button>
        <button onClick={() => setStatus("rejected")} className={`${button} bg-red-600 text-white`}>Reject</button>
      </div>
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

  const page = "min-h-screen bg-[#EEF5F1] px-4 py-8 text-[#0b1325] dark:bg-black dark:text-[#E9F1EC]";

  if (!isAdmin) return <p className={page}>Admins only.</p>;

  return (
    <main className={page}>
      <div className="mx-auto flex max-w-3xl flex-col gap-6">
        <h1 className="text-4xl font-bold">Campaign requests</h1>
        {requests.length === 0 && <p>No requests waiting.</p>}
        {requests.map((campaign) => (
          <RequestCard key={campaign.id} campaign={campaign} />
        ))}
      </div>
    </main>
  );
}

export default AdminPage;