import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";


export default function Contact() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <main className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        {/* heading */}
        <section className="mb-12 text-center">
          <p className="text-sm font-semibold uppercase tracking-wide text-emerald-600">
            Contact Us
          </p>
          <h1 className="mt-2 text-3xl font-bold text-gray-900 sm:text-4xl">
            We would love to hear from you
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-gray-600">
            Have a question about Hisani, a charity you want to verify, or
            something we can improve? Send us a message.
          </p>
        </section>

        {/* form and contact details */}
        <section className="grid gap-8 md:grid-cols-3">
          {/* contact form */}
          <form
            onSubmit={handleSubmit}
            className="space-y-5 rounded-xl bg-white p-6 shadow-sm md:col-span-2"
          >
            <div>
              <label htmlFor="name" className="mb-1 block text-sm font-medium text-gray-700">
                Full name
              </label>
              <input
                id="name"
                type="text"
                required
                className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-200"
              />
            </div>

            <div>
              <label htmlFor="email" className="mb-1 block text-sm font-medium text-gray-700">
                Email
              </label>
              <input
                id="email"
                type="email"
                required
                className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-200"
              />
            </div>

            <div>
              <label htmlFor="subject" className="mb-1 block text-sm font-medium text-gray-700">
                Subject
              </label>
              <input
                id="subject"
                type="text"
                className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-200"
              />
            </div>

            <div>
              <label htmlFor="message" className="mb-1 block text-sm font-medium text-gray-700">
                Message
              </label>
              <textarea
                id="message"
                rows="5"
                required
                className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-200"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full rounded-lg bg-emerald-600 px-6 py-2.5 font-semibold text-white transition hover:bg-emerald-700 sm:w-auto"
            >
              Send message
            </button>

            {sent && (
              <p className="rounded-lg bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
                Thank you! Your message has been sent.
              </p>
            )}
          </form>

          {/* contact details */}
          <div className="h-fit rounded-xl bg-white p-6 shadow-sm">
            <h2 className="mb-4 text-xl font-bold text-gray-900">Get in touch</h2>

            <div className="mb-4">
              <h3 className="text-sm font-semibold uppercase tracking-wide text-emerald-600">
                Email
              </h3>
              <p className="mt-1 text-gray-600">[Hisani@gmail.com]</p>
            </div>

            <div className="mb-4">
              <h3 className="text-sm font-semibold uppercase tracking-wide text-emerald-600">
                Phone
              </h3>
              <p className="mt-1 text-gray-600">[0702051671/0768016082]</p>
            </div>

            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wide text-emerald-600">
                Location
              </h3>
              <p className="mt-1 text-gray-600">Nairobi, Kenya</p>
            </div>
          </div>
        </section>
   
      </main>
           <Footer/>
    </div>
    
  );
}