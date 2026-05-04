"use client";

import { Pixel } from "./Motifs";

const team = [
  { name: "Ranya Barhoumi", role: "research / governance" },
  { name: "Ji Darwish", role: "RF / firmware" },
  { name: "Julie van Essen", role: "concept / writing" },
  { name: "Jordan Gallant", role: "hardware / mesh" },
  { name: "Marit Hoefsloot", role: "performance / drops" }
];

export default function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden px-5 py-24 md:px-10">
      <div className="absolute inset-0 grain" />

      {/* faint accent corners */}
      <span className="absolute left-6 top-6 h-3 w-3 bg-accent" />
      <span className="absolute right-6 top-6 h-3 w-3 bg-accent" />
      <span className="absolute left-6 bottom-6 h-3 w-3 bg-accent" />
      <span className="absolute right-6 bottom-6 h-3 w-3 bg-accent" />

      <div className="relative z-10 mx-auto max-w-5xl">
        <span className="pill">[06] Contact · Submit</span>
        <h2 className="mt-6 font-display text-[12vw] leading-[0.88] md:text-[8vw]">
          Talk to the&nbsp;<span className="accent-underline">collective</span>.
        </h2>
        <p className="mt-6 max-w-2xl text-base leading-relaxed opacity-85">
          Queercom is submitting <em>Out of Band</em> to the [Netstalgia] 406
          Not Acceptable open call. The application form is the official
          channel. For collaboration, drop-points, hardware help, jamming
          complaints, or press — write directly.
        </p>

        <div className="mt-12 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <a
            href="https://error417.expectation.fail/406/netstalgia-not-acceptable/open-call"
            target="_blank"
            rel="noreferrer"
            className="group flex items-center justify-between rounded-[14px] border border-ink/30 bg-cream/70 p-6 transition hover:border-accent hover:bg-cream"
          >
            <div>
              <div className="font-mono text-[10px] uppercase tracking-[0.22em] opacity-65">
                Open call · err417
              </div>
              <div className="mt-2 font-display text-3xl italic">Read the call ↗</div>
            </div>
            <Pixel />
          </a>
          <a
            href="https://error417.data.expectation.fail/form/Wm3b7zPO3Hl0wWJ1pFHFilcI6gkuPYCJKfJq3CYq7hc"
            target="_blank"
            rel="noreferrer"
            className="group flex items-center justify-between rounded-[14px] border border-ink/30 bg-cream/70 p-6 transition hover:border-accent hover:bg-cream"
          >
            <div>
              <div className="font-mono text-[10px] uppercase tracking-[0.22em] opacity-65">
                Application form
              </div>
              <div className="mt-2 font-display text-3xl italic">Submit form ↗</div>
            </div>
            <Pixel />
          </a>
        </div>

        <form
          action="mailto:hello@queercom.radio"
          method="POST"
          encType="text/plain"
          className="mt-12 grid gap-3"
        >
          <div className="grid gap-3 sm:grid-cols-2">
            <input
              required
              name="name"
              placeholder="Your name"
              className="rounded-[14px] border border-ink/30 bg-cream/70 px-5 py-4 font-mono text-sm uppercase tracking-[0.18em] backdrop-blur outline-none focus:border-accent focus:bg-cream"
            />
            <input
              required
              name="email"
              type="email"
              placeholder="Email"
              className="rounded-[14px] border border-ink/30 bg-cream/70 px-5 py-4 font-mono text-sm uppercase tracking-[0.18em] backdrop-blur outline-none focus:border-accent focus:bg-cream"
            />
          </div>
          <select
            name="type"
            className="rounded-[14px] border border-ink/30 bg-cream/70 px-5 py-4 font-mono text-sm uppercase tracking-[0.18em] backdrop-blur outline-none focus:border-accent focus:bg-cream"
            defaultValue=""
          >
            <option value="" disabled>
              Reason for contact
            </option>
            <option>Host a drop-point</option>
            <option>Hardware / firmware help</option>
            <option>Press / writing</option>
            <option>Curatorial</option>
            <option>Jamming complaint</option>
            <option>Other</option>
          </select>
          <textarea
            required
            name="message"
            rows={5}
            placeholder="Plain text. No attachments. We read everything."
            className="rounded-[14px] border border-ink/30 bg-cream/70 px-5 py-4 font-mono text-sm uppercase tracking-[0.18em] backdrop-blur outline-none focus:border-accent focus:bg-cream"
          />
          <button
            type="submit"
            className="mt-2 rounded-full bg-ink px-6 py-4 font-mono text-[11px] uppercase tracking-[0.22em] text-cream transition hover:scale-[1.02] hover:bg-accent"
          >
            Send →
          </button>
        </form>

        <div className="mt-16 grid grid-cols-1 gap-4 border-t border-ink/15 pt-8 sm:grid-cols-2 lg:grid-cols-5">
          {team.map((m) => (
            <div key={m.name} className="font-mono text-[11px] uppercase tracking-[0.2em]">
              <div className="font-display text-xl italic normal-case tracking-normal">
                {m.name}
              </div>
              <div className="mt-1 opacity-65">{m.role}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
