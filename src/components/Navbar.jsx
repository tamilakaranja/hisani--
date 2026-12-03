import { useState } from "react";
import logo from "../assets/logo.png";
import { Link } from "react-router-dom";


const links = [
  { label: "How it works", href: "/#how-it-works" },
  { label: "Features", href: "/#features" },
  { label: "Testimonials", href: "/#testimonials" },
  { label: "About us", href: "/about" },
  { label: "Gallery", href: "/gallery" },
  { label: "Support", href: "/support" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-surface/90 backdrop-blur">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3">
        {/* logo */}
        <a href="/" className="flex items-center gap-2">
          <img src={logo} alt="Hisani logo" className="h-20 w-auto" />
          <span className="font-serif text-2xl font-bold">Hisani</span>
        </a>

        {/* links */}
        <ul className="hidden items-center gap-7 text-sm lg:flex">
                     {links.map((l) => (
            <li key={l.href}>
              {l.href.includes("#") ? (
                <a href={l.href} className="text-ink/80 hover:text-ink">
                  {l.label}
                </a>
              ) : (
                <Link to={l.href} className="text-ink/80 hover:text-ink">
                  {l.label}
                </Link>
              )}
            </li>
          ))}


        </ul>

        {/* buttons */}
        <div className="hidden items-center gap-3 lg:flex">
          <a
            href="/login"
            className="rounded-full border border-line px-5 py-2 text-sm font-semibold hover:bg-page"
          >
            Log in
          </a>
          <a
            href="/signup"
            className="rounded-full bg-gold px-5 py-2 text-sm font-bold text-navy hover:brightness-95"
          >
            Sign up
          </a>
        </div>

        {/* mobile menu button */}
        <button
          onClick={() => setOpen(!open)}
          className="text-2xl lg:hidden"
          aria-label="Toggle menu"
        >
          {open ? "✕" : "☰"}
        </button>
      </nav>

      {/* mobile menu */}
      {open && (
        <div className="border-t border-line bg-surface px-5 pb-5 lg:hidden">
          <ul className="flex flex-col gap-4 py-4">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} onClick={() => setOpen(false)}>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="flex gap-3">
            <a href="/login" className="rounded-full border border-line px-5 py-2 text-sm font-semibold">
              Log in
            </a>
            <a href="/signup" className="rounded-full bg-gold px-5 py-2 text-sm font-bold text-navy">
              Sign up
            </a>
          </div>
        </div>
      )}
    </header>
  );
}