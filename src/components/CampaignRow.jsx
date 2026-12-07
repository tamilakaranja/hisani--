function CampaignRow({ campaign }) {
  const percent = Math.round((campaign.raised / campaign.goal) * 100);
  const filledSegments = Math.round(percent / 10);

  return (
    <article>
      <div>
        <b>{campaign.daysLeft}</b>
        <span>days left</span>
      </div>

      <div>
        <h3>{campaign.title}</h3>
        <p>
          {campaign.charity} · {campaign.donors} donors
        </p>

        <div aria-hidden="true">
          {Array.from({ length: 10 }, (_, i) => (
            <span key={i}>{i < filledSegments ? "■" : "□"}</span>
          ))}
        </div>

        <p>
          KES {campaign.raised.toLocaleString()} of KES{" "}
          {campaign.goal.toLocaleString()} · <b>{percent}%</b>
        </p>
      </div>

      <button type="button">Donate</button>
    </article>
  );
}

export default CampaignRow;