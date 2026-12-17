import Experience from "@/components/Experience";
import Boot from "@/components/Boot";
import Cursor from "@/components/Cursor";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import About from "@/components/About";
import Work from "@/components/Work";
import Stack from "@/components/Stack";
import Timeline from "@/components/Timeline";
import Contact from "@/components/Contact";
import Terminal from "@/components/Terminal";
import ZoomThrough from "@/components/ZoomThrough";
import Footer from "@/components/Footer";
import Reveals from "@/components/Reveals";

export default function Home() {
  return (
    <Experience>
      <Boot />
      <Cursor />
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <About />
        <ZoomThrough />
        <Work />
        <Stack />
        <Timeline />
        <Contact />
        <Footer />
      </main>
      <Reveals />
      <Terminal />
      <div className="grain" aria-hidden />
      <div className="vignette" aria-hidden />
    </Experience>
  );
}
