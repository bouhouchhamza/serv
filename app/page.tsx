import { ContactPreviewSection } from "@/components/sections/ContactPreviewSection";
import { BrandsSection } from "@/components/sections/BrandsSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { WhyChooseUsSection } from "@/components/sections/WhyChooseUsSection";
import { PageTransition } from "@/components/motion/PageTransition";

export default function HomePage() {
  return (
    <PageTransition>
      <HeroSection />
      <ServicesSection />
      <BrandsSection />
      <WhyChooseUsSection />
      <ContactPreviewSection />
    </PageTransition>
  );
}
