import { Suspense } from "react";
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
import Faq from "@/components/Faq";
import { jsonLd, structuredData } from "@/data/site";

export default function Home() {
  return (
    <Experience>
      {/* structured data: who this is, the site, the work and the FAQ (search + AI answer engines) */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(structuredData()) }} />
      <Boot />
      <Cursor />
      <Nav />
      {/* each Suspense boundary hydrates as its own interruptible chunk instead of one long task */}
      <main id="main" tabIndex={-1}>
        <Hero />
        <Suspense>
          <Marquee />
          <About />
        </Suspense>
        {/* zoom + work stay together: their pins must be created in page order */}
        <Suspense>
          <ZoomThrough />
          <Work />
        </Suspense>
        <Suspense>
          <Stack />
          <Timeline />
          <Faq />
        </Suspense>
        <Suspense>
          <Contact />
          <Footer />
        </Suspense>
      </main>
      <Reveals />
      <Suspense>
        <Terminal />
      </Suspense>
      <div className="grain" aria-hidden />
      <div className="vignette" aria-hidden />
    </Experience>
  );
}
