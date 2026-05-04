import type { Metadata } from "next";
import { Instrument_Serif, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Cursor from "@/components/Cursor";

const display = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-display",
  style: ["normal", "italic"]
});

const sans = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-sans"
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono"
});

export const metadata: Metadata = {
  title: "Queercom — Out of Band / [Netstalgia] 406",
  description:
    "Queercom is a queer collective building radio communication infrastructure below the platform. Out of Band — submission to the [Netstalgia] 406 Not Acceptable open call.",
  openGraph: {
    title: "Queercom — Out of Band",
    description:
      "HackRF One + Seeed XIAO ESP32-S3 mesh: queer broadcasts Meta cannot moderate, suspend or delete."
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable} ${mono.variable}`}>
      <body className="font-sans">
        <Cursor />
        {children}
      </body>
    </html>
  );
}
