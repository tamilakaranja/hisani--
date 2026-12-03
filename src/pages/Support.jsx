import Navbar from "../components/Navbar";
// ways to help cards
const options = [
  {
    title: "Donate",
    text: "Give to a campaign you believe in, from any amount, in seconds.",
  },
  {
    title: "Share a story",
    text: "Post a cause to your feed so your friends and family can give too.",
  },
  {
    title: "Volunteer",
    text: "Offer your time and skills to charities that need hands on the ground.",
  },
  {
    title: "Raise funds as a charity",
    text: "Get verified, then run campaigns and post progress reports.",
  },
];

// Steps for paying with M-Pesa 
const paySteps = [
  "Open M-Pesa and choose Lipa na M-Pesa",
  "Choose Paybill",
  "Enter the business number and account name shown here",
  "Enter your amount and your M-Pesa PIN",
];

// How a gift works on Hisani
const journey = [
  {
    title: "Pick a campaign",
    text: "Browse verified charities and choose a cause you believe in.",
  },
  {
    title: "Give any amount",
    text: "Donate in seconds, from any amount, and share it with friends.",
  },
  {
    title: "See the progress",
    text: "Charities post progress reports so you can see what your gift did.",
  },
];

const faqs = [
  {
    q: "Can I give a small amount?",
    a: "Yes. You can give to a campaign from any amount.",
  },
  {
    q: "How do I know a charity is real?",
    a: "Charities get verified before they can run campaigns on Hisani.",
  },
  {
    q: "How will I know my gift made a difference?",
    a: "Charities post progress reports on their campaigns, so you can follow what happens.",
  },
  {
    q: "I can't give money. How else can I help?",
    a: "Share a campaign with your friends and family, or offer your time and skills as a volunteer.",
  },
];



export default function Support() {
  return (
    <div className="min-h-screen bg-page text-ink">
      <Navbar />

{/* ways to help  */}
      <section className="mx-auto max-w-6xl px-5 py-10">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {options.map((item) => (
            <article
              key={item.title}
              className="flex flex-col rounded-3xl border border-line bg-surface p-6"
            >
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-gold/25 text-navy">
                <Icon paths={item.icon} />
              </div>
              <h2 className="mb-2 font-serif text-xl font-bold text-navy">
                {item.title}
              </h2>
              <p className="mb-6 flex-1 text-sm leading-relaxed text-ink/70">
                {item.text}
              </p>
              <a
                href={item.href}
                className="text-sm font-bold text-navy underline decoration-gold decoration-2 underline-offset-4"
              >
                {item.cta}
              </a>
            </article>
          ))}
        </div>
      </section>

      {/* mpesa */}
      <section id="mpesa" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-10">
        <div className="grid gap-8 rounded-3xl bg-navy p-8 text-white md:grid-cols-2 md:p-12">
          {/* left: the details */}
          <div>
            <p className="mb-3 text-[11px] uppercase tracking-[0.15em] text-white/60">
              Give with M-Pesa
            </p>
            <h2 className="mb-6 font-serif text-3xl font-bold md:text-4xl">
              Support Hisani directly
            </h2>

            <div className="mb-6 space-y-4 rounded-2xl bg-white/10 p-5">
              <div>
                <p className="text-xs text-white/60">Paybill</p>
               
                <p className="text-2xl font-bold">[247247]</p>
              </div>
              <div>
                <p className="text-xs text-white/60">Account</p>
               
                <p className="text-2xl font-bold">[Hisani]</p>
              </div>
            </div>

            <a
              href="/donate"
              className="inline-block rounded-full bg-gold px-7 py-3 text-sm font-bold text-navy hover:brightness-95"
            >
              Donate now
            </a>
          </div>

          {/* how to pay */}
          <div>
            <h3 className="mb-5 font-serif text-xl font-bold">How to pay</h3>
            <ol className="space-y-4">
              {paySteps.map((step, i) => (
                <li key={step} className="flex items-start gap-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gold text-sm font-bold text-navy">
                    {i + 1}
                  </span>
                  <span className="pt-1 text-sm leading-relaxed text-white/85">
                    {step}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* how a gift work  */}
      <section id="how" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-14">
        <h2 className="mb-10 text-center font-serif text-3xl font-bold text-navy md:text-4xl">
          How your gift works
        </h2>
        <div className="grid gap-5 md:grid-cols-3">
          {journey.map((step, i) => (
            <div
              key={step.title}
              className="rounded-3xl border border-line bg-surface p-6"
            >
              <span className="mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-navy text-sm font-bold text-white">
                {i + 1}
              </span>
              <h3 className="mb-2 font-serif text-xl font-bold text-navy">
                {step.title}
              </h3>
              <p className="text-sm leading-relaxed text-ink/70">{step.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* qns */}
      <section className="mx-auto max-w-3xl px-5 py-10">
        <h2 className="mb-8 text-center font-serif text-3xl font-bold text-navy md:text-4xl">
          Common questions
        </h2>
        <div className="space-y-3">
          {faqs.map((item) => (
            <details
              key={item.q}
              className="group rounded-2xl border border-line bg-surface px-6 py-4"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-serif text-lg font-bold text-navy">
                {item.q}
                <span className="text-2xl text-gold transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-ink/70">
                {item.a}
              </p>
            </details>
          ))}
        </div>
      </section>

      {/* closing cta*/}
      <section className="mx-auto max-w-6xl px-5 pb-16 pt-10">
        <div className="rounded-3xl bg-gold px-8 py-12 text-center">
          <h2 className="font-serif text-3xl font-bold text-navy md:text-4xl">
            Ready to make a difference?
          </h2>
          <p className="mx-auto mt-3 max-w-md text-sm text-navy/80">
            Join Hisani and give in a way that is social, simple and made in
            Kenya.
          </p>
          <a
            href="/signup"
            className="mt-6 inline-block rounded-full bg-navy px-8 py-3 text-sm font-bold text-white hover:brightness-110"
          >
            Sign up
          </a>
        </div>
      </section>
    </div>
  );
}
