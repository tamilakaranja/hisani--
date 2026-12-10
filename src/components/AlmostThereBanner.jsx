import { deleteDoc, doc } from "firebase/firestore";
import { db } from "../firebase";
import { useAuth } from "../context/AuthContext";
import { useState } from "react";
import CampaignModal from "./CampaignModal";
import CampaignDetailsModal from "./CampaignDetailsModal";
import { useNavigate } from "react-router-dom";

function AlmostThereBanner({ campaign, showActions }) {
  const percent = Math.round((campaign.raised / campaign.goal) * 100);

  const radius = 54;
  const circumference = 2 * Math.PI * radius;
  const filled = (percent / 100) * circumference;
const { user } = useAuth();
const navigate = useNavigate();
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
const [showDetails, setShowDetails] = useState(false);
  return (
    <section
      aria-label="Almost there"
      className="mb-7 grid items-center gap-6 rounded-[28px] border border-transparent bg-[#0b1325] p-6 text-[#E9F1EC] md:grid-cols-[1fr_190px] md:p-8 dark:border-[#1B2840]"
    >
      <div>
        <span className="inline-block rounded-full bg-[#f2b53a] px-3 py-1 text-xs font-bold text-[#0b1325]">
         Top campaign
        </span>

        <h2 className="mb-1.5 mt-3.5 text-3xl font-bold text-[#a9cdbe]">
          {campaign.title}
        </h2>
        <p className="text-[#9FB5AB]">
        {campaign.category} · {campaign.donors || 0} donors
        </p>

        <p className="mt-3.5">
  KES {campaign.raised.toLocaleString()} raised of KES{" "}
  {campaign.goal.toLocaleString()}.
</p>

        <div className="mt-4 flex flex-wrap gap-3">
          <button
            type="button"
                       onClick={() =>
              navigate(
                `/donate?campaign=${encodeURIComponent(campaign.title)}&id=${campaign.id}`
              )
            }
            className="rounded-full bg-[#f2b53a] px-6 py-3 font-bold text-[#0b1325] hover:opacity-90"
          >
            Donate now
          </button>
         <button
  type="button"
  onClick={() => setShowDetails(true)}
  className="rounded-full border border-[#8FB0A0] px-6 py-3 font-semibold text-[#E9F1EC] hover:bg-[#16233B]"
>
  Learn more
</button>
          {isOwner && (
  <button
    type="button"
    onClick={() => setShowEdit(true)}
    className="rounded-full border border-[#a9cdbe] px-6 py-3 font-semibold text-[#a9cdbe] transition hover:bg-[#16233B]"
  >
    Edit
  </button>
)}          {isOwner && (
  <button
    type="button"
    onClick={handleDelete}
    className="rounded-full border border-red-400 px-6 py-3 font-semibold text-red-400 transition hover:bg-red-500 hover:text-white"
  >
    Delete
  </button>
)}
        </div>
      </div>

      <div className="relative mx-auto h-[170px] w-[170px]">
        <svg width="170" height="170" viewBox="0 0 120 120" aria-hidden="true">
          <circle cx="60" cy="60" r={radius} fill="none" stroke="#16233B" strokeWidth="10" />
          <circle
            cx="60"
            cy="60"
            r={radius}
            fill="none"
            stroke="#f2b53a"
            strokeWidth="10"
            strokeLinecap="round"
            strokeDasharray={`${filled} ${circumference}`}
            transform="rotate(-90 60 60)"
          />
        </svg>

        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-4xl font-bold">{percent}%</span>
          <small className="text-xs text-[#a9cdbe]">funded</small>
        </div>
      </div>
      {showEdit && (
  <CampaignModal campaign={campaign} onClose={() => setShowEdit(false)} />
)}

{showDetails && (
  <CampaignDetailsModal campaign={campaign} onClose={() => setShowDetails(false)} />
)}
    </section>
  );
}

export default AlmostThereBanner;