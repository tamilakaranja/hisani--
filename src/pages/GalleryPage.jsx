import { useState } from "react";
import Navbar from "../components/Navbar";
import cancerPatient from "../assets/CancerPatient.jpg";
import hands from "../assets/hands.jpg";
import kenyans from "../assets/kenyans.jpg";
import kidsSmiling from "../assets/kids-smiling.jpg";

const slides = [
  { src: CancerPatient, caption: "Supporting patients" },
  { src: hands, caption: "Helping hands" },
  { src: kenyans, caption: "Kenyans giving together" },
  { src: kidsSmiling, caption: "Smiling kids" },
];

export default function GalleryPage() {
  const [index, setIndex] = useState(0);

  const prev = () => setIndex((index - 1 + slides.length) % slides.length);
  const next = () => setIndex((index + 1) % slides.length);

// This React component tracks the current image position in a slideshow and uses modulo math to smoothly loop forward and backward through the slides



return (
    <div className="min-h-screen bg0page text-ink">
      <Navbar />

      <main className="mx-auto max-w-5xl px-5 md:py-16">
        <section>
            {/* header  */}
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-ink/60">Gallery</p>
          <h1 className="font-serif text-4xl font-bold tracking-tight text-navy sm:text-5xl">Giving in action</h1>
          <p className="mt-4 text-sm text-ink/70 sm:text-base">Moments from campaigns on Hisani.</p>

                    {/* Current Slide Stage */}
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-3xl border border-line bg-surface shadow-sm">
            <img
              src={slides[index].src}
              alt={slides[index].caption}
              className="h-full w-full object-cover transition-all duration-300"
            />

            {/* Left Arrow on Photo */}
            <button
              onClick={prev}
              aria-label="Previous slide"
              className="absolute left-4 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-surface/85 text-xl text-ink shadow-md backdrop-blur-sm transition hover:scale-105 hover:bg-surface sm:h-11 sm:w-11"
            >
              ‹
            </button>

            {/* Right Arrow on Photo */}
            <button
              onClick={next}
              aria-label="Next slide"
              className="absolute right-4 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-surface/85 text-xl text-ink shadow-md backdrop-blur-sm transition hover:scale-105 hover:bg-surface sm:h-11 sm:w-11"
            >
              ›
            </button>

            {/* Bottom-left dark caption pill */}
            <div className="absolute bottom-5 left-5 rounded-full bg-navy px-4 py-2 text-xs font-medium text-white shadow-md sm:text-sm">
              {slides[index].caption}
            </div>
          </div>

          {/* Indicator Dots (Centered below the photo) */}
          <div className="mt-5 flex items-center justify-center gap-2">
            {slides.map((slide, i) => (
              <button
                key={slide.caption}
                onClick={() => setIndex(i)}
                aria-label={`Go to ${slide.caption}`}
                className={`h-2 rounded-full transition-all duration-300 ${
                  i === index
                    ? "w-6 bg-gold"
                    : "w-2 bg-ink/20 hover:bg-ink/40"
                }`}
              />
            ))}
          </div>


          {/* thumbnails */}
          <div className="mt-6 grid grid-cols-4 gap-3 sm:gap-5">
            {slides.map((slide, i) => (
              <button key={slide.caption} onClick={() => setIndex(i)} className={`group relative aspect-[16/10] overflow-hidden rounded-2xl border-2 transition-all ${
                
                   i === index
                    ? "border-gold ring-2 ring-gold/30"
                    : "border-transparent opacity-65 hover:opacity-100"
                }`}
                >
                <img src={slide.src} alt={slide.caption} className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"/>
              </button>
            ))}
          </div>
        </section>
      </main>
    </div>



        );}