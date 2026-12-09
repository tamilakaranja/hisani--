import { useState } from "react";
import CampaignDetailsModal from "./CampaignDetailsModal";
import { Link } from "react-router-dom";


function CampaignCard({ campaign }) {
  const [showDetails, setShowDetails] = useState(false);
  const percent = Math.min(100, Math.round((campaign.raised / campaign.goal) * 100));
  return (
    <article className="rounded-3xl border border-[#C4DACE] bg-white p-4 dark:border-[#1B2840] dark:bg-[#0b1325]">
     <div className="h-40 overflow-hidden rounded-2xl bg-[#D3E5DC] dark:bg-[#16233B]">
  {campaign.imageURL && (
    <img src={campaign.imageURL} alt="" className="h-full w-full object-cover" />
  )}
</div>
      <h3 className="mt-3.5 text-[19px] font-bold text-[#0b1325] dark:text-[#E9F1EC]">
        {campaign.title}
      </h3>
      <p className="text-sm text-[#3E4B5C] dark:text-[#a9cdbe]">
       <Link to={`/profile/${campaign.authorId}`}>{campaign.authorName}</Link> · {campaign.category}
      </p>

      <div className="mb-1.5 mt-3 h-2 rounded-full bg-[#D3E5DC] dark:bg-[#16233B]">
        <div
          className="h-full rounded-full bg-[#f2b53a]"
          style={{ width: `${percent}%` }}
        />
      </div>

      <p className="text-sm text-[#3E4B5C] dark:text-[#a9cdbe]">
        KES {campaign.raised.toLocaleString()} of KES {campaign.goal.toLocaleString()}
      </p>

     <div className="mt-4 flex flex-col gap-2">
  <Link
    to={`/donate?id=${campaign.id}&campaign=${encodeURIComponent(campaign.title)}`}
    className="block w-full rounded-full bg-[#f2b53a] py-3 text-center font-bold text-[#0b1325] transition hover:bg-[#F7D98F]"
  >
    Donate
  </Link>

  <button
    type="button"
    onClick={() => setShowDetails(true)}
    className="w-full rounded-full py-2 font-semibold text-[#3E4B5C] underline-offset-4 transition hover:text-[#0b1325] hover:underline dark:text-[#a9cdbe] dark:hover:text-[#E9F1EC]"
  >
    Learn more
  </button>
</div>


{showDetails && (
  <CampaignDetailsModal campaign={campaign} onClose={() => setShowDetails(false)} />
)}
    </article>
  );
}

export default CampaignCard;