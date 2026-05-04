"use client";

import { useEffect, useState } from "react";
import { Pixel } from "./Motifs";

const links = [
  { href: "#brief", label: "Brief" },
  { href: "#concept", label: "Concept" },
  { href: "#cyberdeck", label: "Deck" },
  { href: "#background", label: "Background" },
  { href: "#methods", label: "Methods" },
  { href: "#exhibit", label: "Exhibit" },
  { href: "#contact", label: "Contact" }
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 flex items-center justify-between px-5 py-4 transition-all md:px-10 ${
        scrolled
          ? "backdrop-blur-md bg-cream/70 border-b border-ink/10"
          : "bg-transparent"
      }`}
    >
      <a href="#brief" className="flex items-center gap-2">
        <Pixel />
        <span className="font-mono text-[11px] uppercase tracking-[0.28em]">queercom</span>
        <span className="hidden font-mono text-[10px] uppercase tracking-[0.25em] opacity-60 md:inline">
          / out of band / 406
        </span>
      </a>
      <nav className="hidden gap-7 font-mono text-[11px] uppercase tracking-[0.22em] md:flex">
        {links.map((l) => (
          <a key={l.href} href={l.href} className="opacity-70 transition hover:opacity-100">
            {l.label}
          </a>
        ))}
      </nav>
      <a
        href="#contact"
        className="rounded-full bg-ink px-4 py-2 font-mono text-[10px] uppercase tracking-[0.22em] text-cream transition hover:scale-[1.04]"
      >
        Open Call ↗
      </a>
    </header>
  );
}
