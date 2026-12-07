function CampaignCard({ campaign }) {
  const percent = Math.round((campaign.raised / campaign.goal) * 100);

  return (
    <article>
      <div>Image goes here</div>

      <h3>{campaign.title}</h3>
      <p>{campaign.charity}</p>

      <div>
        <div style={{ width: `${percent}%` }} />
      </div>

      <p>
        KES {campaign.raised.toLocaleString()} of KES {campaign.goal.toLocaleString()}
      </p>

      <button type="button">Donate</button>
    </article>
  );
}

export default CampaignCard;