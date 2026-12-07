function CampaignRow({ campaign }) {
  const percent = Math.round((campaign.raised / campaign.goal) * 100);
  const filledSegments = Math.round(percent / 10);

  return (
     <article className="mb-3.5 flex items-center gap-5 rounded-3xl border border-[#C4DACE] bg-white px-5 py-4 dark:border-[#1B2840] dark:bg-[#0b1325]">
      <div className="flex h-[84px] w-[84px] shrink-0 flex-col items-center justify-center rounded-[20px] bg-[#D3E5DC] dark:bg-[#16233B]">
        <b className="text-3xl leading-none text-[#0b1325] dark:text-[#E9F1EC]">
          {campaign.daysLeft}
        </b>
        <span className="text-xs text-[#3E4B5C] dark:text-[#9FB5AB]">
          days left
        </span>
      </div>

      <div className="min-w-0 flex-1">
        <h3 className="text-xl font-bold text-[#0b1325] dark:text-[#E9F1EC]">
          {campaign.title}
        </h3>
        <p className="text-sm text-[#3E4B5C] dark:text-[#9FB5AB]">
          {campaign.charity} · {campaign.donors} donors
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

      <button
        type="button"
        className="shrink-0 rounded-full border-2 border-[#0b1325] bg-white px-5 py-2.5 font-bold text-[#0b1325] hover:bg-[#D3E5DC] dark:border-[#a9cdbe] dark:bg-transparent dark:text-[#a9cdbe] dark:hover:bg-[#16233B]"
      >
        Donate
      </button>
    </article>
  );
}

export default CampaignRow;