"use client";
import { useEffect, useState } from "react";

const LINKS = [
  ["#work", "What I do"], ["#watch", "Watch"], ["#topics", "Topics"],
  ["#story", "Story"], ["#gallery", "Gallery"]
];

export default function Nav() {
  const [stuck, setStuck] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 40);
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <header className={`nav${stuck ? " nav--stuck" : ""}${open ? " nav--open" : ""}`}>
      <div className="nav__in">
        <a className="nav__mark" href="#top" onClick={() => setOpen(false)}>
          <span className="nav__name">Fuad Abu Safi</span>
          <span className="nav__role">MC. Facilitator. Speaker.</span>
        </a>
        <nav className="nav__links" id="navlinks" aria-label="Primary">
          {LINKS.map(([h, l]) => (
            <a key={h} href={h} onClick={() => setOpen(false)}>{l}</a>
          ))}
          <a className="nav__cta" href="#book" onClick={() => setOpen(false)}>Book Fuad</a>
        </nav>
        <button
          className="nav__toggle" aria-expanded={open} aria-controls="navlinks"
          onClick={() => setOpen(v => !v)}
        >
          <span className="nav__bars" aria-hidden="true"><i /><i /></span>
          <span className="sr">Menu</span>
        </button>
      </div>
    </header>
  );
}
