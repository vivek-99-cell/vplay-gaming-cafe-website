import { useState } from "react";

const links = [
  { label: "Home", href: "#home" },
  { label: "Rates", href: "#pricing" },
  { label: "Games", href: "#games" },
  { label: "Book", href: "#booking" },
  { label: "Visit", href: "#visit" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="navbar" aria-label="Main navigation">
      <a className="nav-brand" href="#home" onClick={() => setOpen(false)}>
        <span>VPLAY</span>
        <strong>ARENA</strong>
      </a>

      <button
        className="nav-toggle"
        type="button"
        aria-expanded={open}
        aria-controls="nav-links"
        aria-label={open ? "Close navigation" : "Open navigation"}
        onClick={() => setOpen((value) => !value)}
      >
        <span />
        <span />
        <span />
      </button>

      <div id="nav-links" className={`nav-links ${open ? "open" : ""}`}>
        {links.map((link) => (
          <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
            {link.label}
          </a>
        ))}
        <a className="nav-book" href="#booking" onClick={() => setOpen(false)}>
          Book now
        </a>
      </div>
    </nav>
  );
}
