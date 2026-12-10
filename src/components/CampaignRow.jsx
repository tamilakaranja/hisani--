import { deleteDoc, doc } from "firebase/firestore";
import { db } from "../firebase";
import { useAuth } from "../context/AuthContext";
import { useState } from "react";
import CampaignModal from "./CampaignModal";
import { Link } from "react-router-dom";


function CampaignRow({ campaign, showActions }) {
  const percent = Math.round((campaign.raised / campaign.goal) * 100);
  const filledSegments = Math.round(percent / 10);

const { user } = useAuth();
const isOwner = showActions && user?.uid === campaign.authorId;

async function handleDelete() {
  if (!window.confirm("Delete this campaign? This can't be undone.")) return;

  try {
    await deleteDoc(doc(db, "campaigns", campaign.id));
  } catch (error) {
    console.error(error);
    alert("Couldn't delete the campaign. Try again.");
  }
}

const [showEdit, setShowEdit] = useState(false);
  return (
     <article className="mb-3.5 flex items-center gap-5 rounded-3xl border border-[#C4DACE] bg-white px-5 py-4 dark:border-[#1B2840] dark:bg-[#0b1325]">
    <div className="flex h-[84px] w-[84px] shrink-0 items-center justify-center overflow-hidden rounded-[20px] bg-[#D3E5DC] text-3xl font-bold text-[#0b1325] dark:bg-[#16233B] dark:text-[#E9F1EC]">
  {campaign.imageURL ? (
    <img src={campaign.imageURL} alt="" className="h-full w-full object-cover" />
  ) : (
    campaign.title?.[0]?.toUpperCase()
  )}
</div>

      <div className="min-w-0 flex-1">
        <h3 className="text-xl font-bold text-[#0b1325] dark:text-[#E9F1EC]">
          {campaign.title}
        </h3>
        <p className="text-sm text-[#3E4B5C] dark:text-[#9FB5AB]">
          {campaign.category} · {campaign.donors || 0} donors
        </p>

        <div className="mb-1.5 mt-2.5 flex gap-1" aria-hidden="true">
          {Array.from({ length: 10 }, (_, i) => (
            <span
              key={i}
              className={`h-2 flex-1 rounded ${
                i < filledSegments
                  ? "bg-[#f2b53a]"
                  : "bg-[#D3E5DC] dark:bg-[#16233B]"
              }`}
            />
          ))}
        </div>

        <p className="text-sm text-[#3E4B5C] dark:text-[#9FB5AB]">
          KES {campaign.raised.toLocaleString()} of KES{" "}
          {campaign.goal.toLocaleString()} ·{" "}
          <b className="text-[#0b1325] dark:text-[#E9F1EC]">{percent}%</b>
        </p>
      </div>

     <div className="flex shrink-0 flex-col gap-2">
  <Link
    to={`/donate?id=${campaign.id}&campaign=${encodeURIComponent(campaign.title)}`}
    className="rounded-full border-2 border-[#0b1325] bg-white px-5 py-2.5 text-center font-bold text-[#0b1325] hover:bg-[#D3E5DC] dark:border-[#a9cdbe] dark:bg-transparent dark:text-[#a9cdbe] dark:hover:bg-[#16233B]"
  >
    Donate
  </Link>
{isOwner && (
  <button
    type="button"
    onClick={() => setShowEdit(true)}
    className="rounded-full border-2 border-[#8FB0A0] px-5 py-1.5 text-sm font-bold text-[#0b1325] transition hover:bg-[#D3E5DC] dark:border-[#2A3A55] dark:text-[#E9F1EC] dark:hover:bg-[#16233B]"
  >
    Edit
  </button>
)}
  {isOwner && (
    <button
      type="button"
      onClick={handleDelete}
      className="rounded-full border-2 border-red-500 px-5 py-1.5 text-sm font-bold text-red-600 transition hover:bg-red-500 hover:text-white dark:border-red-400 dark:text-red-400 dark:hover:bg-red-500 dark:hover:text-white"
    >
      Delete
    </button>
  )}
</div>
{showEdit && (
  <CampaignModal campaign={campaign} onClose={() => setShowEdit(false)} />
)}
    </article>
  );
}

export default CampaignRow;