function StatsStrip({ campaigns }) {
  const activeCount = campaigns.length;
  const totalRaised = campaigns.reduce((sum, c) => sum + c.raised, 0);
  const nextDeadline = Math.min(...campaigns.map((c) => c.daysLeft));

  return (
    <section aria-label="Summary">
      <div>
        <b>{activeCount}</b>
        <span>active campaigns</span>
      </div>

      <div>
        <b>KES {totalRaised.toLocaleString()}</b>
        <span>raised so far</span>
      </div>

      <div>
        <b>{nextDeadline} days</b>
        <span>to the next deadline</span>
      </div>
    </section>
  );
}

export default StatsStrip;