import { useEffect, useRef } from "react";

function CampaignDetailsModal({ campaign, onClose }) {
  const dialogRef = useRef(null);
  const percent = Math.min(100, Math.round((campaign.raised / campaign.goal) * 100));

  useEffect(() => {
    if (!dialogRef.current.open) dialogRef.current.showModal();
  }, []);

  return (
    <dialog ref={dialogRef} onClose={onClose} aria-labelledby="details-title">
      <button type="button" onClick={onClose} aria-label="Close">✕</button>

      {campaign.imageURL && <img src={campaign.imageURL} alt="" />}

      <h2 id="details-title">{campaign.title}</h2>
      <p>{campaign.authorName} · {campaign.category}</p>

      <p>{campaign.story}</p>

      <progress value={percent} max="100" />
      <p>
        KES {campaign.raised.toLocaleString()} of KES {campaign.goal.toLocaleString()} · {percent}%
      </p>

      <button type="button">Donate</button>
    </dialog>
  );
}

export default CampaignDetailsModal;