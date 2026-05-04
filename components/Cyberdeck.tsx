import { Pixel } from "./Motifs";

const inspiration = [
  { handle: "@mewtru", note: "Tru Narla — engineer, prolific maker" },
  { handle: "@createdbyeo", note: "deconstructed builds, plaid + glitter" },
  { handle: "@miskina______", note: "cases inside Polly Pocket shells" },
  { handle: "@valeruteart", note: "Hello Kitty makeup-case decks" },
  { handle: "@wireditgirls", note: "femme maker community" }
];

export default function Cyberdeck() {
  return (
    <section
      id="cyberdeck"
      className="relative overflow-hidden border-y border-ink/15 bg-cream px-5 py-24 md:px-10"
    >
      <div className="absolute inset-0 grain pointer-events-none" />

      <div className="relative z-10 mx-auto grid max-w-7xl gap-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <span className="pill">[02b] Cyberdeck</span>
          <h2 className="mt-4 font-display text-6xl italic leading-[0.92] md:text-7xl">
            The queercom&nbsp;
            <span className="accent-underline">deck</span>.
          </h2>
          <p className="mt-6 max-w-xl text-base leading-relaxed opacity-85">
            The receiver is not a phone. It&apos;s a cyberdeck — a small,
            hand-built, ugly-beautiful portable computer carrying the
            mesh client, the antenna, the LoRa radio and the keys.
            Every initiate gets one or builds one.
          </p>
          <p className="mt-4 max-w-xl text-base leading-relaxed opacity-85">
            The cyberdeck resurgence is largely femme. Polly Pocket
            shells with Raspberry Pis inside. Hello Kitty makeup
            cases with mechanical keyboards. Plaid, glitter, exposed
            ribbon cable. <em>Building a cyberdeck is the most punk
            thing you can do right now</em> (Dazed, 2026). We agree.
            The queercom deck inherits that lineage — femme,
            modular, repairable, embarrassed of nothing.
          </p>

          <ul className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {inspiration.map((c) => (
              <li
                key={c.handle}
                className="flex items-baseline justify-between gap-3 rounded-[14px] border border-ink/20 bg-bone/60 px-4 py-3"
              >
                <span className="font-mono text-[12px] uppercase tracking-[0.18em]">
                  {c.handle}
                </span>
                <span className="text-right text-xs opacity-75">{c.note}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] opacity-70">
            <Pixel /> Reference build → @mewtru, &ldquo;How I Made a Cyberdeck&rdquo;
          </div>
        </div>

        <div className="relative lg:col-span-5">
          <div className="relative mx-auto w-full max-w-[360px] overflow-hidden rounded-[14px] border border-ink/20 bg-ink shadow-[0_20px_60px_-20px_rgba(12,12,12,0.45)]">
            <div className="relative" style={{ aspectRatio: "9 / 16" }}>
              <iframe
                src="https://www.youtube.com/embed/cnolnh2zLdM"
                title="How I Made a Cyberdeck — @mewtru"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                className="absolute inset-0 h-full w-full"
              />
            </div>
            <div className="flex items-center justify-between border-t border-ink/40 bg-cream px-4 py-3 font-mono text-[10px] uppercase tracking-[0.22em]">
              <span className="flex items-center gap-2">
                <Pixel /> reference
              </span>
              <a
                href="https://www.youtube.com/shorts/cnolnh2zLdM"
                target="_blank"
                rel="noreferrer"
                className="opacity-75 hover:opacity-100"
              >
                @mewtru ↗
              </a>
            </div>
          </div>
          <p className="mx-auto mt-3 max-w-[360px] text-center font-mono text-[10px] uppercase tracking-[0.22em] opacity-60">
            via russh.com — &ldquo;Why are the coolest girls you know building cyberdecks?&rdquo;
          </p>
        </div>
      </div>
    </section>
  );
}
