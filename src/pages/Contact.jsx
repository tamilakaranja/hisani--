import { useState } from "react";
import Navbar from "../components/Navbar";

export default function Contact() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };
  
  return (
    <div>
      <Navbar />

      <main>
        {/* heading */}
        <section>
          <p>Contact Us</p>
          <h1>We would love to hear from you</h1>
          <p>
            Have a question about Hisani, a charity you want to verify, or
            something we can improve? Send us a message.
          </p>
        </section> 
    

   {/* form  */}
        <section>
          {/* contact form */}
          <form onSubmit={handleSubmit}>
            <div>
              <label htmlFor="name">Full name</label>
              <input id="name" type="text" required />
            </div>

            <div>
              <label htmlFor="email">Email</label>
              <input id="email" type="email" required />
            </div>

            <div>
              <label htmlFor="subject">Subject</label>
              <input id="subject" type="text" />
            </div>

            <div>
              <label htmlFor="message">Message</label>
              <textarea id="message" rows="5" required></textarea>
            </div>

            <button type="submit">Send message</button>

            {sent && <p>Thank you! Your message has been sent.</p>}
          </form>

     {/* contact details */}
          <div>
            <h2>Get in touch</h2>

            <div>
              <h3>Email</h3>
              <p>[your email]</p>
            </div>

            <div>
              <h3>Phone</h3>
              <p>[your phone number]</p>
            </div>

            <div>
              <h3>Location</h3>
              <p>Nairobi, Kenya</p>
            </div>
          </div>
        </section>
      </main>




  </div>
    );
}