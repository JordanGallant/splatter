# Lezanne — Stylist Portfolio

A Y2K-charged Next.js 15 portfolio template for stylist Lezanne. Bold patterns,
ladybugs, clouds, gold chains, chrome type, holographic gradients, and a custom
cursor.

## Stack

- Next.js 15 (App Router) + TypeScript
- Tailwind CSS 3 (custom Y2K palette + animations)
- `next/font` (Instrument Serif display + Space Grotesk + JetBrains Mono)
- Zero runtime deps beyond React

## Local

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Structure

```
app/
  layout.tsx         # fonts, cursor, metadata
  page.tsx           # single-page composition
  globals.css        # tailwind + chrome / holo / grain helpers
components/
  Cursor.tsx         # custom magnetic cursor
  Motifs.tsx         # Ladybug, Cloud, Heart, Star, ChainLink, Flower SVGs
  Marquee.tsx        # ticker bands (ink / chrome / holo)
  Nav.tsx
  Hero.tsx           # parallax blobs + motifs
  Work.tsx           # 6 project cards w/ holo gradients
  About.tsx          # moodboard + chain borders
  Services.tsx
  Press.tsx          # featured-in + clients + pull quote
  Contact.tsx        # form + socials
  Footer.tsx
```

## Customizing

- Replace project copy in `components/Work.tsx` and add real imagery via
  `next/image` (the gradient cards are placeholders so the template ships
  without assets).
- Swap motifs in `components/Motifs.tsx`. Each is a self-contained SVG.
- Palette + animations live in `tailwind.config.ts`.

## Deploy

Push to GitHub and import the repo on Vercel — zero-config.
