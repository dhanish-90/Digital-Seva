import { TopBar } from "@/components/ui/TopBar";
import { NavBar } from "@/components/ui/NavBar";
import { HeroCarousel } from "@/components/sections/HeroCarousel";
import { AboutSection } from "@/components/sections/AboutSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { PartnerSection } from "@/components/sections/PartnerSection";
import { FeaturesSection } from "@/components/sections/FeaturesSection";
import { InfoSections } from "@/components/sections/CtaSections";
import { Footer } from "@/components/ui/Footer";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <TopBar />
      <NavBar />
      
      <main className="flex-grow">
        <HeroCarousel />
        <AboutSection />
        <ServicesSection />
        <PartnerSection />
        <FeaturesSection />
        <InfoSections />
      </main>

      <Footer />
    </div>
  );
}
