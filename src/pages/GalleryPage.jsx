import { useState } from "react";
import Navbar from "../components/Navbar";
import cancerPatient from "../assets/CancerPatient.jpg";
import hands from "../assets/hands.jpg";
import kenyans from "../assets/kenyans.jpg";
import kidsSmiling from "../assets/kids-smiling.jpg";

const slides = [
  { src: cancerPatient, caption: "Supporting patients" },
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

          {/* current slide */}
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-3xl border border-line bg-surface shadow-sm">
            <img src={slides[index].src} alt={slides[index].caption} className="h-full w-full object-cover transition-all duration-300" />
            <p>{slides[index].caption} </p>
          </div>

          

    {/* arrows */}
          <div className="mt-5 flex items-center justify-between px-1">
            <button onClick={prev} aria-label="Previous slide">‹</button>
            <button onClick={next} aria-label="Next slide" className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-surface text-lg text-ink/80 shadow-xs transition hover:bg-page hover:text-ink">›</button>
          </div>

          {/* dots */}
          <div>
            {slides.map((slide, i) => (
              <button
                key={slide.caption}
                onClick={() => setIndex(i)}
                aria-label={`Go to ${slide.caption}`}
              >
                {i === index ? "." : "."}
              </button>
            ))}
          </div>

          {/* thumbnails */}
          <div>
            {slides.map((slide, i) => (
              <button key={slide.caption} onClick={() => setIndex(i)}>
                <img src={slide.src} alt={slide.caption} />
              </button>
            ))}
          </div>
        </section>
      </main>
    </div>



        );}