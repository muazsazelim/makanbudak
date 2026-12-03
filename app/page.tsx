import { About, Contact, Hero, SiteFooter, SiteHeader, Team, Work } from "@/components/Sections";

export default function Home() {
  return (
    <div className="page">
      <SiteHeader />
      <main>
        <Hero />
        <About />
        <Work />
        <Team />
        <Contact />
      </main>
      <SiteFooter />
    </div>
  );
}
