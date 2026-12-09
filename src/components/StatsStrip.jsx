function StatsStrip({ campaigns }) {
  const activeCount = campaigns.filter((c) => c.raised < c.goal).length;
  const totalRaised = campaigns.reduce((sum, c) => sum + c.raised, 0);
  const totalGoal = campaigns.reduce((sum, c) => sum + c.goal, 0);
 
 
  const tileClass =
    "rounded-[20px] border border-[#C4DACE] bg-white px-5 py-4 dark:border-[#1B2840] dark:bg-[#0b1325]";
  const numberClass =
    "block text-2xl font-bold text-[#0b1325] dark:text-[#E9F1EC] md:text-3xl";
  const labelClass = "text-sm text-[#3E4B5C] dark:text-[#9FB5AB]";
  
  
  
  return (
     <section
      aria-label="Summary"
      className="mb-6 grid gap-4 sm:grid-cols-3"
    >


     <div className={tileClass}>
        <b className={numberClass}>{activeCount}</b>
        <span className={labelClass}>active campaigns</span>
      </div>

  <div className={tileClass}>
        <b className={numberClass}>KES {totalRaised.toLocaleString()}</b>
        <span className={labelClass}>raised so far</span>
      </div>

<div className={tileClass}>
  <b className={numberClass}>KES {totalGoal.toLocaleString()}</b>
  <span className={labelClass}>total goal</span>
</div>
    </section>
  );
}

export default StatsStrip;