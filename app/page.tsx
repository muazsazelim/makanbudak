import { About, Contact, Faq, Hero, Process, SiteFooter, Team, Work } from "@/components/Sections";
import { SiteHeader } from "@/components/SiteHeader";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <Work />
        <About />
        <Process />
        <Team />
        <Faq />
        <Contact />
      </main>
      <SiteFooter />
    </>
  );
}
