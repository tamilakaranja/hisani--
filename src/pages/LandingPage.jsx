import Navbar from "../components/Navbar";
import heroImage from "../assets/man.jpg";

export default function LandingPage() {
  return (
    <div>
      <Navbar />

      <main>
        {/* hero section  */}
         <section className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 lg:grid-cols-2 lg:py-24">
          <div>
            <span>Giving, made social</span>

            <h1>
              Give with people and charities you <span>trust.</span>
            </h1>

            <p>
              Share stories, follow verified charities and donate through
              M-Pesa, then see exactly what your giving achieved.
            </p>

            <div>
              <a href="/signup">Create free account</a>
              <a href="/login">Log in</a>
            </div>

            <p>Every charity is verified before it can raise funds.</p>
          </div>

          <div>
            <img src={heroImage} alt="An elderly man recieving donation" />
          </div>
        </section>
      </main>
    </div>
  );
}