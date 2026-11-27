import { About } from "@/components/about";
import { Contact, SiteFooter } from "@/components/contact";
import { Hero } from "@/components/hero";
import { Highlights } from "@/components/highlights";
import { KickoffLoader } from "@/components/kickoff-loader";
import { Motion } from "@/components/motion";
import { Season } from "@/components/season";
import { SiteNav } from "@/components/site-nav";
import { Squad } from "@/components/squad";

export default function Home() {
  return (
    <>
      <SiteNav />
      <main id="main">
        <Hero />
        <About />
        <Season />
        <Highlights />
        <Squad />
        <Contact />
      </main>
      <SiteFooter />
      <Motion />
      <KickoffLoader />
    </>
  );
}
