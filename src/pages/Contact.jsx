import { useState } from "react";
import Navbar from "../components/Navbar";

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

      {/* form and contact details stay the same for now */}
    </main>
  </div>





);



 }

