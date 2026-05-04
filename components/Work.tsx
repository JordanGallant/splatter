import { Pixel } from "./Motifs";

type Tile = {
  n: string;
  title: string;
  sub: string;
  body: string;
  tag: string;
};

const tiles: Tile[] = [
  {
    n: "01",
    title: "HackRF One",
    sub: "Base station · 1 MHz – 6 GHz",
    body: "A single SDR transceiver acts as the project's broadcast spine: encrypted queer fragments outbound, full-spectrum survey of where queer signals are jammed or absent inbound. The base station is a witness as much as a transmitter.",
    tag: "Hardware"
  },
  {
    n: "02",
    title: "XIAO ESP32-S3",
    sub: "Seeed Studio · ~€8 / node",
    body: "Thumbnail-sized microcontrollers with Wi-Fi, BLE and an attached LoRa expansion. Cheap enough to deploy by the hundred; small enough to sew into a binder, hide behind a sticker, drop in a coat pocket, leave on a windowsill.",
    tag: "Mesh node"
  },
  {
    n: "03",
    title: "LoRa 868",
    sub: "EU ISM band · sub-GHz",
    body: "Licence-exempt, low-power, long-range. A single coin-cell node reaches several kilometres in line-of-sight. The nodes form a peer-to-peer mesh that needs no SIM, no DNS, no Meta.",
    tag: "Protocol"
  },
  {
    n: "04",
    title: "Ciphertext",
    sub: "XChaCha20-Poly1305 · pre-shared keys",
    body: "Nothing is in the clear. To anyone scanning, the broadcast is statistical noise. To an initiate with the right key on their wearable, it's a flyer, an address, a flirt, an alert that Club Church is being raided again.",
    tag: "Layer"
  },
  {
    n: "05",
    title: "Drop Points",
    sub: "Club Church · Spuistraat 14 · etc.",
    body: "Nodes live in queer venues, bathrooms, bookshops, the back of De Balie. Each location quietly transmits a fragment of the work. The map of drop points is itself the exhibition; finding one is finding the work.",
    tag: "Site"
  },
  {
    n: "06",
    title: "Initiate Hardware",
    sub: "Wearable receivers",
    body: "Badge-sized XIAO + LoRa receivers worn by participants. They light up, vibrate, or blink a single accent pixel when a friendly broadcast is in range. The cursor is no longer the algorithm — it's the body.",
    tag: "Receiver"
  }
];

export default function Work() {
  return (
    <section id="concept" className="relative px-5 py-24 md:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="flex items-end justify-between gap-6">
          <div>
            <span className="pill">[01] Concept</span>
            <h2 className="mt-4 font-display text-6xl italic leading-[0.92] md:text-8xl">
              The infrastructure&nbsp;
              <span className="accent-underline">refuses</span>&nbsp;the platform.
            </h2>
            <p className="mt-6 max-w-2xl text-base leading-relaxed opacity-80">
              <em>Out of Band</em> is a small, ugly, working radio mesh: one
              base station and a handful of microcontrollers carrying queer
              communication on frequencies Meta has no jurisdiction over. It is
              not a metaphor. It transmits.
            </p>
          </div>
          <div className="hidden font-mono text-[10px] uppercase tracking-[0.22em] opacity-70 md:block">
            <Pixel /> 06 components
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-[14px] border border-ink/20 bg-ink/15 sm:grid-cols-2 lg:grid-cols-3">
          {tiles.map((t) => (
            <article
              key={t.n}
              className="group relative flex flex-col gap-5 bg-cream p-7 transition-colors hover:bg-bone"
              data-cursor="hover"
            >
              <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.22em] opacity-70">
                <span>{t.n}</span>
                <span>{t.tag}</span>
              </div>

              <div>
                <h3 className="font-display text-3xl italic leading-tight md:text-4xl">
                  {t.title}
                </h3>
                <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.22em] opacity-65">
                  {t.sub}
                </p>
              </div>

              <p className="text-sm leading-relaxed opacity-85">{t.body}</p>

              <div className="mt-auto flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] opacity-0 transition group-hover:opacity-80">
                <Pixel /> read on
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
