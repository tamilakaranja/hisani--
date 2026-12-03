import "./Support.css";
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

   