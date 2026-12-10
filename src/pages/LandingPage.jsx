import Navbar from "../components/Navbar";
import heroImage from "../assets/man.jpg";
import TrustStrip from "../components/TrustStrip";
import Footer from "../components/Footer";

import ChatWidget from "../components/ChatWidget";

// how it works section 
const steps = [
  {
    number: "1",
    title: "Join and follow",
    text: "Create a profile, follow friends and verified charities, and share your own stories.",
  },
  {
    number: "2",
    title: "Discover causes",
    text: "Explore campaigns by category, see who is behind them and what they need.",
  },
  {
    number: "3",
    title: "Give and see impact",
    text: "Donate with M-Pesa and follow progress reports that show where your money went.",
  },
];



// features 

const features = [
  {
    title: "A social feed with stories",
    text: "Post photos, videos and updates, like, comment and message the people you follow.",
     style: "bg-forest text-white",
  },
  {
    title: "Verified charity pages",
    text: "Charities share their mission, activities and campaigns on a dedicated page.",
     style: "bg-gold text-navy",
  },
  {
    title: "Linked causes",
    text: "Attach a charity or campaign to your profile or any post so followers can give in one tap.",
    style: "bg-sage text-navy",
  },
  {
    title: "Impact tracking",
    text: "Charities post progress reports and proof of how contributions were used.",
      style: "border border-line bg-surface",
  },
];


// testimonials

const testimonials = [
  {
    quote:
      "I used to wonder where my donations went. Now I get a progress report with photos. It feels like giving to a friend's project.",
    name: "Wanjiru M.",
    role: "Donor, Nairobi",
  },
  {
    quote:
      "Our library campaign reached its goal in weeks. Followers shared our updates and could give in one tap.",
    name: "Brian O.",
    role: "Charity founder, Kisumu",
  },
  {
    quote:
      "The verified badge gave my friends confidence to donate. Paying with M-Pesa took seconds.",
    name: "Fatuma A.",
    role: "Volunteer, Mombasa",
  },
];




export default function LandingPage() {



  return (
    <div>
      <Navbar />
       

      <main>



        {/* hero section  */}
         <section className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 lg:grid-cols-2 lg:py-24">
          <div>
            <span className="inline-block rounded-full bg-sage px-4 py-1 text-xs font-bold uppercase tracking-wider text-navy">Giving, made social</span>

            <h1 className="mt-5 font-serif text-5xl font-bold leading-tight lg:text-7xl">
              Give with people and charities you
               <span className="text-accent">trust.</span>
            </h1>

            <p className="mt-5 max-w-xl text-lg text-muted">
              Share stories, follow verified charities and donate through
              M-Pesa, then see exactly what your giving achieved.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a href="/signup" className="rounded-full bg-gold px-7 py-3 font-bold text-navy hover:brightness-95">Create free account</a>
              <a href="/login" className="rounded-full border border-line px-7 py-3 font-semibold hover:bg-surface">Log in</a>
            </div>

            <p className="mt-5 text-s text-muted">Every charity is verified before it can raise funds.</p>
          </div>

          <div>
            <img src={heroImage} alt="An elderly man recieving donation" className="h-80 w-full rounded-3xl object-cover lg:h-[460px]" />
          </div>
        </section>





{/* trust strip */}



        <TrustStrip/>

{/* how it works */}
   <section id="how-it-works" className="mx-auto max-w-7xl scroll-mt-20 px-4 py-10 lg:py-10 ">
          <p className="text-center text-xs font-bold uppercase tracking-widest text-accent">How it works</p>
          <h2 className="mx-auto mt-3 max-w-2xl text-center font-serif text-3xl font-bold leading-tight lg:text-5xl">Three steps from caring to making a difference</h2>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {steps.map((step) => (
              <div key={step.number} className="rounded-3xl border border-line bg-surface p-8">
                <span className="font-serif text-5xl font-bold text-accent">{step.number}</span>
                <h3 className="mt-4 font-serif text-2xl font-bold">{step.title}</h3>
                <p className="mt-2 text-muted">{step.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Features section */}
      <section
          id="features"
          className="mt-1mx-auto max-w-7xl scroll-mt-20 px-4 py-16 lg:py-10"
        >
          <p className="text-center text-xs font-bold uppercase tracking-widest text-accent">
            Features
          </p>
          <h2 className="mt-3 text-center font-serif text-3xl font-bold lg:text-5xl">
            Everything in one place
          </h2>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {features.map((feature) => (
              <div
                key={feature.title}
                className={`rounded-3xl p-8 lg:p-10 ${feature.style}`}
              >
                <h3 className="font-serif text-2xl font-bold">
                  {feature.title}
                </h3>
                <p className="mt-3 opacity-80">{feature.text}</p>
              </div>
            ))}
          </div>
        </section>

{/* testimonials  */}


<section id="testimonials" className="mx-auto max-w-7xl scroll-mt-20 px-4 py-16 lg:py-24">
          <p className="text-center text-xs font-bold uppercase tracking-widest text-accent">Testimonials</p>
          <h2 className="mt-3 text-center font-serif text-3xl font-bold lg:text-5xl">Kind words from our community</h2>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {testimonials.map((item) => (
              <div key={item.name} className="flex flex-col justify-between rounded-3xl border border-line bg-white p-8 transition duration-300 hover:-translate-y-1 hover:shadow-lg">
                <p className="text-lg leading-relaxed">“{item.quote}”</p>

                <div className="mt-6 border-t border-line pt-4">
                  <p className="font-bond">{item.name}</p>
                  <p className="text-sm text-muted">{item.role}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
{/* cta setion  */}


 <section id="get-started" className="mx-auto max-w-7xl scroll-mt-20 px-4 py-10 lg:py-5">
          <div className="mx-auto max-w-4xl rounded-3xl bg-white px-6 py-12 text-center shadow-sm lg:py-16">
            <h2 className="font-serif text-3xl font-bold lg:text-4xl">Ready to make a difference?</h2>
            <p className="mx-auto mt-3 max-w-md text-sm text-muted lg:text-base">Join Hisani and start giving, or start raising for your cause.</p>
            <a href="/signup" className="mt-6 inline-block rounded-full bg-gold px-7 py-3 font-bold text-navy transition hover:brightness-95">Sign up free</a>
          </div>
        </section>


      </main>
      <Footer />
      <ChatWidget />
    </div>
  );
}
