import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
function CampaignDetailsModal({ campaign, onClose }) {
  const dialogRef = useRef(null);
  const percent = Math.min(100, Math.round((campaign.raised / campaign.goal) * 100));

  useEffect(() => {
    if (!dialogRef.current.open) dialogRef.current.showModal();
  }, []);

 return (
  <dialog ref={dialogRef} onClose={onClose} aria-labelledby="details-title" className="m-auto max-h-[90vh] w-[calc(100%-2rem)] max-w-xl overflow-y-auto rounded-3xl bg-white text-[#0b1325] shadow-2xl backdrop:bg-black/70 backdrop:backdrop-blur-sm dark:bg-[#0b1325] dark:text-[#E9F1EC]">
    <div className="relative h-56 bg-gradient-to-r from-[#f2b53a] via-[#F7D98F] to-[#A9CDBE]">
      {campaign.imageURL && (
        <img src={campaign.imageURL} alt="" className="h-full w-full object-cover" />
      )}
      <button type="button" onClick={onClose} aria-label="Close" className="absolute right-4 top-4 h-10 w-10 rounded-full bg-white/80 font-bold text-[#0b1325] hover:bg-white">✕</button>
    </div>

    <div className="p-6">
      <h2 id="details-title" className="text-2xl font-extrabold">{campaign.title}</h2>
      <p className="mt-1 text-sm text-[#3E4B5C] dark:text-[#a9cdbe]">
     <Link
  to={`/profile/${campaign.authorId}`}
  className="font-semibold text-[#0b1325] underline-offset-2 hover:text-[#8a5f00] hover:underline dark:text-[#E9F1EC] dark:hover:text-[#f2b53a]"
>
  {campaign.authorName}
</Link> · {campaign.category}
      </p>

      <p className="mt-4 whitespace-pre-line">{campaign.story}</p>

      <div className="mb-1.5 mt-5 h-3 rounded-full bg-[#D3E5DC] dark:bg-[#16233B]">
        <div className="h-full rounded-full bg-[#f2b53a]" style={{ width: `${percent}%` }} />
      </div>
      <p className="text-sm text-[#3E4B5C] dark:text-[#a9cdbe]">
        KES {campaign.raised.toLocaleString()} of KES {campaign.goal.toLocaleString()} ·{" "}
        <b className="text-[#0b1325] dark:text-[#E9F1EC]">{percent}%</b>
      </p>
<div className="mt-5 flex flex-col gap-2">
  <Link
    to={`/donate?id=${campaign.id}&campaign=${encodeURIComponent(campaign.title)}`}
    className="block w-full rounded-full bg-[#f2b53a] py-3 text-center text-lg font-extrabold text-[#0b1325] transition hover:bg-[#F7D98F]"
  >
    Donate
  </Link>

  <Link
    to={`/profile/${campaign.authorId}`}
    className="w-full rounded-full border-2 border-[#8FB0A0] py-2.5 text-center font-bold text-[#0b1325] transition hover:bg-[#D3E5DC] dark:border-[#2A3A55] dark:text-[#E9F1EC] dark:hover:bg-[#16233B]"
  >
    View profile
  </Link>
</div>
    </div>
  </dialog>
);
}

export default CampaignDetailsModal;