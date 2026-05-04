"use client";

import { useEffect, useRef } from "react";
import { Pixel } from "./Motifs";

export default function Hero() {
  const wrap = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      if (!wrap.current) return;
      const { innerWidth, innerHeight } = window;
      const x = (e.clientX / innerWidth - 0.5) * 2;
      const y = (e.clientY / innerHeight - 0.5) * 2;
      wrap.current.style.setProperty("--mx", x.toString());
      wrap.current.style.setProperty("--my", y.toString());
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <section
      id="brief"
      ref={wrap}
      className="relative min-h-[100svh] overflow-hidden pt-24"
      style={{ ["--mx" as string]: 0, ["--my" as string]: 0 }}
    >
      <div className="absolute inset-0 grain pointer-events-none" />

      {/* faint grid backdrop */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(#0c0c0c 1px, transparent 1px), linear-gradient(90deg, #0c0c0c 1px, transparent 1px)",
          backgroundSize: "48px 48px"
        }}
      />

      <div className="relative z-10 mx-auto flex min-h-[80svh] max-w-7xl flex-col justify-end px-5 pb-16 md:px-10">
        <div className="flex flex-wrap items-center gap-3 font-mono text-[10px] uppercase tracking-[0.22em]">
          <span className="pill">
            <Pixel /> Open Call · [Netstalgia] 406
          </span>
          <span className="pill">Utrecht · NL</span>
          <span className="pill">Submitted MAY · 2026</span>
        </div>

        <h1 className="mt-8 font-display text-[15vw] leading-[0.84] md:text-[10.5vw]">
          <span className="block italic">Out of</span>
          <span className="block">
            <span className="accent-underline">band.</span>
          </span>
          <span className="mt-2 block font-mono text-[3vw] not-italic uppercase tracking-[0.18em] md:text-[1.1vw]">
            ⟶ a queer communication layer
            &nbsp;·&nbsp; below the platform
            &nbsp;·&nbsp; SDR + mesh
          </span>
        </h1>

        <div className="mt-12 grid grid-cols-1 items-end gap-6 md:grid-cols-3">
          <p className="max-w-md text-base leading-relaxed opacity-85 md:col-span-2">
            <span className="strike">Visibility</span> is the
            trap. <em>Out of Band</em> is a refusal infrastructure:
            a HackRF One base station and a swarm of Seeed XIAO
            ESP32-S3 nodes carrying encrypted queer broadcasts on
            radio frequencies Meta cannot moderate, suspend or
            delete. No platform. No algorithm. No 406.
          </p>
          <div className="flex flex-wrap gap-3 md:justify-end">
            <a
              href="#concept"
              className="rounded-full bg-ink px-6 py-3 font-mono text-[11px] uppercase tracking-[0.22em] text-cream transition hover:scale-[1.04]"
            >
              Read the proposal →
            </a>
            <a
              href="https://error417.expectation.fail/406/netstalgia-not-acceptable/open-call"
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-ink/40 bg-cream/40 px-6 py-3 font-mono text-[11px] uppercase tracking-[0.22em] backdrop-blur transition hover:bg-cream"
            >
              Open call ↗
            </a>
          </div>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-4 border-t border-ink/15 pt-8 font-mono text-[10px] uppercase tracking-[0.22em] opacity-75 md:grid-cols-4">
          <div>
            <div className="opacity-60">Collective</div>
            <div className="mt-1 text-ink">Ranya Barhoumi · Ji Darwish · Julie van Essen · Jordan Gallant · Marit Hoefsloot</div>
          </div>
          <div>
            <div className="opacity-60">Hardware</div>
            <div className="mt-1 text-ink">HackRF One · XIAO ESP32-S3 · LoRa</div>
          </div>
          <div>
            <div className="opacity-60">Budget</div>
            <div className="mt-1 text-ink">€7,000</div>
          </div>
          <div>
            <div className="opacity-60">Status</div>
            <div className="mt-1 text-ink">Draft · v.0.4</div>
          </div>
        </div>
      </div>
    </section>
  );
}
