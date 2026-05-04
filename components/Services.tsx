import { Pixel } from "./Motifs";

const phases = [
  {
    n: "01",
    title: "Spectrum survey",
    when: "Month 1–2",
    desc: "HackRF One records and maps the local RF environment around queer venues in Amsterdam and Utrecht. Where is jamming present, where is silence, where is leakage. The survey itself is documentation.",
    deliver: ["RF waterfall recordings", "Annotated spectrum map", "Quiet-band shortlist", "Open-source capture rig"]
  },
  {
    n: "02",
    title: "Mesh build",
    when: "Month 2–4",
    desc: "Twenty XIAO ESP32-S3 nodes are flashed, soldered to LoRa transceivers, encrypted with a shared symmetric key, and stress-tested. Cases are 3D-printed in matte off-white; antennas are sewable.",
    deliver: ["20 nodes assembled", "Firmware on GitHub", "Wearable enclosures", "Key-rotation protocol"]
  },
  {
    n: "03",
    title: "Drop & broadcast",
    when: "Month 4–8",
    desc: "Nodes are placed in collaboration with queer venues — Club Church, Queer Agenda, Dyke March Amsterdam, friendly bookshops. Each transmits a fragment of the project. The base station broadcasts a daily encrypted bulletin.",
    deliver: ["20+ live drop points", "Daily bulletin (≥ 90 days)", "Pickup workshops", "Field repair kit"]
  },
  {
    n: "04",
    title: "Decode & document",
    when: "Month 8–12",
    desc: "The online exhibition opens. A live spectrogram of the base station, an audio archive of decoded bulletins, a web 'decoder' that fails politely. Failure is part of the work; the visitor is not entitled to legibility.",
    deliver: ["Web decoder (open source)", "Live spectrogram feed", "Audio archive", "Plain-text terms of use"]
  }
];

export default function Services() {
  return (
    <section id="methods" className="relative px-5 py-24 md:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="flex items-end justify-between">
          <div>
            <span className="pill">[03] Methods · Timeline</span>
            <h2 className="mt-4 font-display text-6xl italic md:text-8xl">
              Build it, hide it,&nbsp;
              <span className="accent-underline">share it.</span>
            </h2>
            <p className="mt-6 max-w-2xl text-base leading-relaxed opacity-80">
              Twelve months. Off-the-shelf hardware. Open firmware.
              Closed key. The methodology mirrors the politics: cheap,
              redundant, repairable, refusable.
            </p>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-[14px] border border-ink/20 bg-ink/15 md:grid-cols-2">
          {phases.map((s) => (
            <article
              key={s.n}
              className="group relative bg-cream p-8 transition-colors hover:bg-bone"
              data-cursor="hover"
            >
              <div className="flex items-start justify-between">
                <span className="font-mono text-[11px] uppercase tracking-[0.22em] opacity-60">
                  {s.n} · {s.when}
                </span>
                <Pixel />
              </div>
              <h3 className="mt-4 font-display text-4xl italic md:text-5xl">{s.title}</h3>
              <p className="mt-4 max-w-md text-sm leading-relaxed opacity-85">{s.desc}</p>

              <ul className="mt-6 grid grid-cols-2 gap-2">
                {s.deliver.map((d) => (
                  <li
                    key={d}
                    className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] opacity-80"
                  >
                    <span className="h-1.5 w-1.5 bg-accent" />
                    {d}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
