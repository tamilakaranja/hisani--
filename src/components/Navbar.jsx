import { useState } from "react";
import logo from "../assets/logo.png";

const links = [
  { label: "How it works", href: "#how-it-works" },
  { label: "Features", href: "#features" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "About us", href: "/about" },
  { label: "Gallery", href: "/gallery" },
  { label: "Support", href: "/support" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header>
      <nav>
        {/* logo */}
        <a href="/">
          <img src={logo} alt="Hisani logo" />
          <span>Hisani</span>
        </a>

        {/* links */}
        <ul>
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href}>{l.label}</a>
            </li>
          ))}
        </ul>

        {/* buttons */}
        <div>
          <a href="/login">Log in</a>
          <a href="/signup">Sign up</a>
        </div>

        {/* mobile menu button */}
        <button onClick={() => setOpen(!open)}>{open ? "✕" : "☰"}</button>
      </nav>

      {/* mobile menu */}
      {open && (
        <div>
          <ul>
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} onClick={() => setOpen(false)}>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <a href="/login">Log in</a>
          <a href="/signup">Sign up</a>
        </div>
      )}
    </header>
  );
}