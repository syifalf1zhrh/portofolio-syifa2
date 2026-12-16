import { About } from "@/components/sections/About";
import { Activities } from "@/components/sections/Activities";
import { Contact } from "@/components/sections/Contact";
import { Education } from "@/components/sections/Education";
import { Exploring } from "@/components/sections/Exploring";
import { Hero } from "@/components/sections/Hero";
import { Interests } from "@/components/sections/Interests";
import { Projects } from "@/components/sections/Projects";
import { Skills } from "@/components/sections/Skills";
import { BackToTop } from "@/components/layout/BackToTop";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { MagazineCover } from "@/components/interactions/MagazineCover";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { profile } from "@/data/profile";

export default function HomePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    email: profile.email,
    address: profile.location,
    url: profile.linkedinUrl,
    jobTitle: "IT student seeking a first internship",
    affiliation: "Universitas Gadjah Mada",
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <MagazineCover />
      <ScrollProgress />
      <SiteHeader />
      <main id="content">
        <Hero />
        <About />
        <Interests />
        <Projects />
        <Skills />
        <Education />
        <Activities />
        <Exploring />
        <Contact />
      </main>
      <SiteFooter />
      <BackToTop />
    </>
  );
}
