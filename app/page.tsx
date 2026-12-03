import { About, Contact, Hero, Marquee, SiteFooter, SiteHeader, Team, Work } from "@/components/Sections";

export default function Home() {
  return (
    <div className="page">
      <SiteHeader />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Work />
        <Team />
        <Contact />
      </main>
      <SiteFooter />
    </div>
  );
}
