import { Pixel } from "./Motifs";

export default function Footer() {
  return (
    <footer className="relative bg-ink px-5 py-12 text-cream md:px-10">
      <div className="mx-auto flex max-w-7xl flex-col items-start gap-8 md:flex-row md:items-end md:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <Pixel />
            <span className="font-mono text-[11px] uppercase tracking-[0.28em]">
              queercom / out of band / 406
            </span>
          </div>
          <p className="mt-3 max-w-sm text-sm opacity-75">
            Queercom is a small queer collective building radio
            communication infrastructure below the platform. Out of
            Band is its first project, submitted to
            err417.expectation.fail — May 2026.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-x-12 gap-y-2 font-mono text-[11px] uppercase tracking-[0.22em] opacity-80">
          <a href="#brief">Brief</a>
          <a href="#background">Background</a>
          <a href="#concept">Concept</a>
          <a href="#methods">Methods</a>
          <a href="#exhibit">Exhibit</a>
          <a href="#contact">Contact</a>
        </div>
      </div>
      <div className="mx-auto mt-10 flex max-w-7xl flex-col gap-2 border-t border-cream/15 pt-6 text-[10px] uppercase tracking-[0.22em] opacity-65 md:flex-row md:justify-between">
        <span>© {new Date().getFullYear()} Queercom · Utrecht / Amsterdam</span>
        <span>Mirrored on the mesh · static · no tracking · 12 KB</span>
      </div>
    </footer>
  );
}
