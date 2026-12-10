import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Link } from "react-router-dom";
import teamPhoto from "../assets/ourteam.jpg";
function AboutPage() {
  return (
    <div>
      <Navbar />

            <main>
        <header>
          <div>
            <p>About Hisani</p>
            <h1>Giving that feels close to home.</h1>
            <p>
              Hisani is a social giving platform for Kenya. Discover verified
              charities, follow the causes you care about, and give in a few
              taps with M-Pesa.
            </p>

            <div>
              <Link to="/signup">Join Hisani</Link>
              <Link to="/campaigns">See campaigns</Link>
            </div>
          </div>
<img src={teamPhoto} alt="The Hisani team" />
        </header>
      </main>
      <Footer />
    </div>
  );
}

export default AboutPage;