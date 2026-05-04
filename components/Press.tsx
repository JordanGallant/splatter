import { Pixel } from "./Motifs";

const exhibition = [
  {
    title: "Live spectrogram",
    note: "Browser-rendered waterfall plot of the HackRF base station's local RF environment, streaming 24/7 at low bitrate. The visitor watches queer transmissions appear as bright, brief vertical strokes."
  },
  {
    title: "Decoder.fail",
    note: "An honestly-named web app. Paste a captured ciphertext, choose a key, watch it fail. Successful decodes return one fragment of the work. Most attempts return polite errors. This is the point."
  },
  {
    title: "Drop-point map",
    note: "An interactive map of node locations, with intentional inaccuracy: addresses are blurred to the nearest queer venue and rotated weekly. The map is honest about the fact that it is a partial map."
  },
  {
    title: "Plain-text manifesto",
    note: "A 12 KB UTF-8 file. No CSS. No tracking. Mirrored across the mesh. Reads identically in lynx, mutt, or a node's serial console."
  }
];

const criteria = [
  {
    k: "Theme",
    v: "Out of Band literally exits the platform layer. It does not return to nostalgic internets — it builds the unsurveilled queer infrastructure those internets only ever promised."
  },
  {
    k: "Conceptual depth",
    v: "An infrastructural project: protocols, governance, key distribution and aesthetics treated with equal seriousness. The hardware is the argument."
  },
  {
    k: "Urgency",
    v: "Two suspensions of queer platforms in six months on a single network. The work cannot wait for Meta to grow ethics; it pre-empts the next deletion."
  },
  {
    k: "Feasibility",
    v: "Off-the-shelf, well-documented hardware. €7,000 covers 1× HackRF, 25× XIAO + LoRa, enclosures, deployment, travel inside NL. Open-ended by design — the mesh outlives the exhibition."
  },
  {
    k: "Risk · failure",
    v: "Radio fails for a living. Range varies. Keys leak. Nodes get stolen, found by the wrong people, used as drink coasters. Failure is built into the medium and we will document it cheerfully — including the bits that get us yelled at by the Agentschap Telecom."
  },
  {
    k: "Online format",
    v: "Live spectrogram, decoder.fail, drop-point map and a plain-text manifesto. The exhibition is small, hostile to surveillance, and intentionally accessible from a 56k modem."
  },
  {
    k: "CV / scope",
    v: "Five-person collective, mixed software / hardware / performance / curatorial backgrounds. Budget scaled to a one-base-station, twenty-node deployment. Documentation included."
  }
];

export default function Press() {
  return (
    <section id="exhibit" className="relative bg-ink px-5 py-24 text-cream md:px-10">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <span className="pill border-cream/30 bg-cream/10 text-cream">[04] Online exhibition</span>
          <h2 className="mt-4 font-display text-6xl italic leading-[0.92] md:text-7xl">
            How it&nbsp;<span className="accent-underline">shows</span>.
          </h2>
          <p className="mt-6 max-w-md text-sm leading-relaxed opacity-85">
            The work is hardware in the world, but the online exhibition
            is what you can see from anywhere. Four small, honest things:
          </p>

          <ul className="mt-8 divide-y divide-cream/15">
            {exhibition.map((p) => (
              <li key={p.title} className="py-5">
                <div className="font-display text-2xl italic md:text-3xl">{p.title}</div>
                <div className="mt-1 text-sm opacity-85">{p.note}</div>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-7">
          <span className="pill border-cream/30 bg-cream/10 text-cream">[05] Selection criteria · response</span>
          <h3 className="mt-4 font-display text-4xl italic md:text-5xl">
            Why <span className="accent-underline">Out of Band</span> fits.
          </h3>

          <ul className="mt-8 grid grid-cols-1 gap-px overflow-hidden rounded-[14px] border border-cream/20 bg-cream/10">
            {criteria.map((c) => (
              <li
                key={c.k}
                className="flex flex-col gap-2 bg-ink p-5 md:flex-row md:items-start md:gap-6"
              >
                <div className="flex shrink-0 items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] md:w-44">
                  <Pixel /> {c.k}
                </div>
                <div className="text-sm leading-relaxed opacity-90">{c.v}</div>
              </li>
            ))}
          </ul>

          <blockquote className="mt-12 rounded-[14px] border border-cream/20 bg-cream/5 p-8 backdrop-blur">
            <p className="font-display text-2xl italic leading-snug md:text-3xl">
              &ldquo;Bonus points to projects that engage with failure
              and reflect on it with humour.&rdquo;
            </p>
            <footer className="mt-4 font-mono text-[11px] uppercase tracking-[0.22em] opacity-70">
              — open call, error417.expectation.fail
            </footer>
            <p className="mt-6 text-sm opacity-90">
              Half of our nodes will probably end up flat on a bar
              floor in the Spuistraat. We will photograph them there.
            </p>
          </blockquote>
        </div>
      </div>
    </section>
  );
}
