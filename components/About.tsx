import { Pixel } from "./Motifs";

const log = [
  "23 APR 2026 — Queer Agenda suspended on Instagram. Second time in six months.",
  "23 APR 2026 — Club Church's Meta presence taken offline.",
  "Each suspension cites \"Community Guidelines.\" None give specifics.",
  "Their audiences live on Instagram. Suspension = community closure.",
  "Algorithmic visibility now decides which bodies are socially real.",
  "Marleen Stikker's De Digitale Stad (1994) imagined a public digital city.",
  "It was net-aristocratic, but it was unsurveilled.",
  "The 'free' internet became leased space inside Meta's living room.",
  "Pixelfed, Mastodon, Signal Broadcast — better, but still platforms.",
  "Below the platform, there is radio."
];

export default function About() {
  return (
    <section
      id="background"
      className="relative overflow-hidden bg-bone px-5 py-24 md:px-10"
    >
      <div className="absolute inset-0 grain pointer-events-none" />

      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <span className="pill">[02] Background</span>
          <h2 className="mt-4 font-display text-6xl italic leading-[0.9] md:text-7xl">
            Visibility is a&nbsp;<span className="accent-underline">trap</span>.
          </h2>
          <p className="mt-8 max-w-md text-base leading-relaxed opacity-85">
            Meta-owned platforms became the default room queer
            communities meet in. Their community guidelines —
            ostensibly protective — are routinely deployed to
            shadowban, suspend and delete queer and sex-worker
            accounts without explanation. On April 23rd 2026, this
            happened to Queer Agenda and Club Church for the second
            time in six months.
          </p>
          <p className="mt-4 max-w-md text-base leading-relaxed opacity-85">
            The threat shapes behaviour even before suspension lands.
            A conversation about <em>how to make my work more visible</em>{" "}
            collapses immediately into <em>when to post, what
            performs, how often</em>. Visibility stops meaning
            experimentation or community and starts meaning obedience
            to platform logic.
          </p>
          <p className="mt-4 max-w-md text-base leading-relaxed opacity-85">
            <span className="strike">Digital erasure</span> is
            inseparable from social erasure. Silence is not absence —
            it is consent to that erasure being normalised.
          </p>

          <div className="mt-10 grid grid-cols-3 gap-4">
            {[
              { n: "2×", l: "Suspensions / 6mo" },
              { n: "0", l: "Reasons given" },
              { n: "1994", l: "De Digitale Stad" }
            ].map((s) => (
              <div
                key={s.l}
                className="rounded-[14px] border border-ink/20 bg-cream/70 p-4 backdrop-blur"
              >
                <div className="font-display text-4xl italic">{s.n}</div>
                <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.22em] opacity-70">
                  {s.l}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative lg:col-span-7">
          <div className="relative overflow-hidden rounded-[14px] border border-ink/20 bg-cream/80">
            <div className="absolute inset-0 grain" />
            <div className="relative z-10 flex h-full flex-col gap-6 p-6 md:p-10">
              <div className="flex justify-between font-mono text-[10px] uppercase tracking-[0.22em]">
                <span className="flex items-center gap-2">
                  <Pixel /> live log
                </span>
                <span>err.406 / netstalgia</span>
              </div>

              <ul className="flex flex-col divide-y divide-ink/10 text-sm leading-relaxed">
                {log.map((m, i) => (
                  <li key={i} className="flex gap-3 py-3 font-mono text-[11px] uppercase tracking-[0.18em]">
                    <span className="opacity-50">{String(i + 1).padStart(2, "0")}</span>
                    <span>{m}</span>
                  </li>
                ))}
              </ul>

              <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.22em]">
                <span>append-only · self-hosted</span>
                <span className="rounded-full bg-ink px-3 py-1 text-cream">last sync 04.05</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
