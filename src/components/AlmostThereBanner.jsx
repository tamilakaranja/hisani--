
const percent = percentOf(campaign);

  const radius = 54;
  const circumference = 2 * Math.PI * radius;
  const filled = (percent / 100) * circumference;

  function AlmostThereBanner({ campaign }) {
  const percent = Math.round((campaign.raised / campaign.goal) * 100);

  const radius = 54;
  const circumference = 2 * Math.PI * radius;
  const filled = (percent / 100) * circumference;

  return (
    <section
      aria-label="Almost there"
      className="mb-7 grid items-center gap-6 rounded-[28px] border border-transparent bg-[#0b1325] p-6 text-[#E9F1EC] md:grid-cols-[1fr_190px] md:p-8 dark:border-[#1B2840]"
    >
      <div>
        <span className="inline-block rounded-full bg-[#f2b53a] px-3 py-1 text-xs font-bold text-[#0b1325]">
          Almost there
        </span>

        <h2 className="mb-1.5 mt-3.5 text-3xl font-bold text-[#a9cdbe]">
          {campaign.title}
        </h2>
        <p className="text-[#9FB5AB]">
          {campaign.charity} · {campaign.donors} donors
        </p>

        <p className="mt-3.5">
          KES {campaign.raised.toLocaleString()} raised of KES{" "}
          {campaign.goal.toLocaleString()}. Only {campaign.daysLeft} days left
          to close the gap.
        </p>

        <div className="mt-4 flex flex-wrap gap-3">
          <button
            type="button"
            className="rounded-full bg-[#f2b53a] px-6 py-3 font-bold text-[#0b1325] hover:opacity-90"
          >
            Donate now
          </button>
          <button
            type="button"
            className="rounded-full border border-[#8FB0A0] px-6 py-3 font-semibold text-[#E9F1EC] hover:bg-[#16233B]"
          >
            Learn more
          </button>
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
    </section>
  );
}

export default AlmostThereBanner;