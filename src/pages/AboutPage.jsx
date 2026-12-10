import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Link } from "react-router-dom";
import teamPhoto from "../assets/ourteam.jpg";
function AboutPage() {
    return (
    <div className="min-h-screen bg-[#EEF5F1] dark:bg-black">
      <Navbar />

      <main>
        <header className="mx-auto grid max-w-[1120px] items-center gap-14 px-4 py-16 sm:px-10 md:grid-cols-[1.3fr_1fr]">
          <div>
            <p className="text-sm font-bold uppercase tracking-widest text-[#3E4B5C] dark:text-[#9FB5AB]">
              About Hisani
            </p>
            <h1 className="mt-3.5 font-serif text-5xl font-bold leading-tight text-[#0b1325] md:text-6xl dark:text-[#E9F1EC]">
              Giving that feels close to home.
            </h1>
            <p className="mt-5 max-w-lg text-xl leading-relaxed text-[#3E4B5C] dark:text-[#9FB5AB]">
              Hisani is a social giving platform for Kenya. Discover verified
              charities, follow the causes you care about, and give in a few
              taps with M-Pesa.
            </p>

            <div className="mt-7 flex flex-wrap gap-3.5">
              <Link
                to="/signup"
                className="rounded-full bg-[#f2b53a] px-7 py-3.5 font-bold text-[#0b1325] hover:brightness-95"
              >
                Join Hisani
              </Link>
                        <Link
                to="/contact"
                className="rounded-full border border-[#8FB0A0] px-7 py-3.5 font-bold text-[#0b1325] hover:bg-[#D3E5DC] dark:border-[#2A3A55] dark:text-[#E9F1EC] dark:hover:bg-[#16233B]"
              >
                Contact us
              </Link>
            </div>
          </div>

          <img
            src={teamPhoto}
            alt="The Hisani team"
            className="aspect-[4/3] w-full rounded-[32px] border border-[#C4DACE] object-cover dark:border-[#1B2840]"
          />
        </header>
                <section className="mx-auto grid max-w-[1120px] gap-4 px-4 py-14 sm:px-10 md:grid-cols-[1fr_1.5fr] md:gap-14">
          <h2 className="font-serif text-4xl font-bold text-[#0b1325] dark:text-[#E9F1EC]">
            Who we are
          </h2>
          <p className="text-lg leading-relaxed text-[#3E4B5C] dark:text-[#9FB5AB]">
            Hisani is a social giving platform built in Kenya. We bring
            verified charities, campaigns and the people who support them into
            one place, so giving is simple, visible and shared.
          </p>
        </section>

        <section className="mx-auto grid max-w-[1120px] gap-4 border-t border-[#C4DACE] px-4 py-14 sm:px-10 md:grid-cols-[1fr_1.5fr] md:gap-14 dark:border-[#1B2840]">
          <h2 className="font-serif text-4xl font-bold text-[#0b1325] dark:text-[#E9F1EC]">
            Our mission
          </h2>
          <p className="text-lg leading-relaxed text-[#3E4B5C] dark:text-[#9FB5AB]">
            To make giving easy and trusted for everyone in Kenya, by
            connecting people to verified charities and letting them give in a
            few taps with M-Pesa.
          </p>
        </section>

        <section className="mx-auto grid max-w-[1120px] gap-4 border-t border-[#C4DACE] px-4 py-14 sm:px-10 md:grid-cols-[1fr_1.5fr] md:gap-14 dark:border-[#1B2840]">
          <h2 className="font-serif text-4xl font-bold text-[#0b1325] dark:text-[#E9F1EC]">
            Our vision
          </h2>
          <p className="text-lg leading-relaxed text-[#3E4B5C] dark:text-[#9FB5AB]">
            A Kenya where generosity is part of everyday life, and every
            community has the support it needs to thrive.
          </p>
        </section>
               <section className="mx-auto max-w-[1120px] border-t border-[#C4DACE] px-4 py-14 sm:px-10 dark:border-[#1B2840]">
          <h2 className="font-serif text-4xl font-bold text-[#0b1325] dark:text-[#E9F1EC]">
            What we stand for
          </h2>

          <div className="mt-7 grid gap-5 md:grid-cols-3">
            <div className="rounded-[28px] border border-[#C4DACE] bg-white p-7 dark:border-[#1B2840] dark:bg-[#0b1325]">
              <h3 className="font-serif text-2xl font-bold text-[#0b1325] dark:text-[#E9F1EC]">
                Trust
              </h3>
              <p className="mt-2 leading-relaxed text-[#3E4B5C] dark:text-[#9FB5AB]">
                Charities carry a Verified badge, so you know who you are
                giving to.
              </p>
            </div>

            <div className="rounded-[28px] border border-[#C4DACE] bg-white p-7 dark:border-[#1B2840] dark:bg-[#0b1325]">
              <h3 className="font-serif text-2xl font-bold text-[#0b1325] dark:text-[#E9F1EC]">
                Community
              </h3>
              <p className="mt-2 leading-relaxed text-[#3E4B5C] dark:text-[#9FB5AB]">
                Giving is better together. Follow friends, share campaigns and
                cheer each other on.
              </p>
            </div>

            <div className="rounded-[28px] border border-[#C4DACE] bg-white p-7 dark:border-[#1B2840] dark:bg-[#0b1325]">
              <h3 className="font-serif text-2xl font-bold text-[#0b1325] dark:text-[#E9F1EC]">
                Clarity
              </h3>
              <p className="mt-2 leading-relaxed text-[#3E4B5C] dark:text-[#9FB5AB]">
                Progress bars and goals show where every campaign stands, in
                plain Kenyan shillings.
              </p>
            </div>
          </div>
        </section> 
      </main>

      <Footer />
    </div>
  );
}

export default AboutPage;