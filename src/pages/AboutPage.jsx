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
      </main>

      <Footer />
    </div>
  );
}

export default AboutPage;