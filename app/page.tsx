import About from "@/components/About";
import Contact from "@/components/Contact";
import Cyberdeck from "@/components/Cyberdeck";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Nav from "@/components/Nav";
import Press from "@/components/Press";
import Services from "@/components/Services";
import Work from "@/components/Work";

const tickerTop = [
  "Error 406",
  "Not Acceptable",
  "Out of Band",
  "868 MHz",
  "XIAO ESP32-S3",
  "HackRF One",
  "Below the platform",
  "Queer mesh"
];

const tickerMid = [
  "Shadowban",
  "Suspended",
  "Deleted",
  "Reinstated",
  "Suspended again"
];

const tickerLow = [
  "Decoder.fail",
  "Drop point",
  "Spectrogram",
  "Plain text",
  "12 KB",
  "No tracking"
];

export default function Page() {
  return (
    <main>
      <Nav />
      <Hero />
      <Marquee items={tickerTop} variant="ink" />
      <Work />
      <Marquee items={tickerMid} variant="accent" reverse />
      <Cyberdeck />
      <About />
      <Services />
      <Marquee items={tickerLow} variant="paper" />
      <Press />
      <Contact />
      <Footer />
    </main>
  );
}
