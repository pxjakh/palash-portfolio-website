import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { Hero } from "@/components/hero/Hero";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Experience } from "@/components/experience/Experience";
import { Interests } from "@/components/sections/Interests";
import { Projects } from "@/components/projects/Projects";
import { Writing } from "@/components/writing/Writing";

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="sr-only rounded-full bg-copper px-4 py-2 font-semibold text-on-copper focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[70]"
      >
        Skip to content
      </a>
      <SiteHeader />
      <main id="main">
        <Hero />
        <About />
        <Projects />
        <Experience />
        <Writing />
        <Interests />
        <Contact />
      </main>
      <SiteFooter />
    </>
  );
}
