import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Work from "@/components/Work";
import Stack from "@/components/Stack";
import About from "@/components/About";
import Play from "@/components/Play";
import ConnectStrip from "@/components/ConnectStrip";
import ConnectRail from "@/components/ConnectRail";
import ScrollRail from "@/components/ScrollRail";
import Footer from "@/components/Footer";
import { getSocialLinks } from "@/lib/socials";

export default function Home() {
  const links = getSocialLinks();

  return (
    <main className="relative overflow-x-clip bg-paper">
      <Header />
      <ConnectRail links={links} />
      <ScrollRail />

      <Hero />
      <Marquee />
      <Work />
      <Stack />
      <About />
      <Play />

      <div className="bg-ink">
        <ConnectStrip links={links} />
        <Footer />
      </div>
    </main>
  );
}
