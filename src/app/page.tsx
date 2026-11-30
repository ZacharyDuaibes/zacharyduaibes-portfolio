import { About } from "@/components/about";
import { Contact, SiteFooter } from "@/components/contact";
import { Controls } from "@/components/controls";
import { Hero } from "@/components/hero";
import { Highlights } from "@/components/highlights";
import { Motion } from "@/components/motion";
import { OffPitch } from "@/components/off-pitch";
import { Season } from "@/components/season";
import { SiteNav } from "@/components/site-nav";
import { Squad } from "@/components/squad";

export default function Home() {
  return (
    <>
      <SiteNav />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <About />
        <Season />
        <Highlights />
        <Squad />
        <OffPitch />
        <Contact />
      </main>
      <SiteFooter />
      <Motion />
      <Controls />
    </>
  );
}
