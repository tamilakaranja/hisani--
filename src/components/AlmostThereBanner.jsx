function AlmostThereBanner({ campaigns }) {
  const percentOf = (c) => Math.round((c.raised / c.goal) * 100);

  const campaign = campaigns.reduce((best, c) =>
    percentOf(c) > percentOf(best) ? c : best
  );

  const percent = percentOf(campaign);

  const radius = 54;
  const circumference = 2 * Math.PI * radius;
  const filled = (percent / 100) * circumference;

  return (
    <section aria-label="Almost there">
      <div>
        <span>Almost there</span>

        <h2>{campaign.title}</h2>
        <p>
          {campaign.charity} · {campaign.donors} donors
        </p>

        <p>
          KES {campaign.raised.toLocaleString()} raised of KES{" "}
          {campaign.goal.toLocaleString()}. Only {campaign.daysLeft} days left
          to close the gap.
        </p>

        <button type="button">Donate now</button>
        <button type="button">Learn more</button>
      </div>

      <div>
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
        <span>{percent}%</span>
        <small>funded</small>
      </div>
    </section>
  );
}

export default AlmostThereBanner;