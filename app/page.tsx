import AppHighlightSection from "@/components/landing/AppHighlightSection";
import CapabilitiesSection from "@/components/landing/CapabilitiesSection";
import CollaborationSection from "@/components/landing/CollaborationSection";
import CraftedSection from "@/components/landing/CraftedSection";
import CtaSection from "@/components/landing/CtaSection";
import FaqSection from "@/components/landing/FaqSection";
import HeroSection from "@/components/landing/HeroSection";
import PortfolioSection from "@/components/landing/PortfolioSection";
import ProcessSection from "@/components/landing/ProcessSection";
import RevealObserver from "@/components/landing/RevealObserver";
import ScrollToTop from "@/components/landing/ScrollToTop";
import ServicesSection from "@/components/landing/ServicesSection";
import SiteFooter from "@/components/landing/SiteFooter";
import SiteHeader from "@/components/landing/SiteHeader";
import TechnologySection from "@/components/landing/TechnologySection";
import TrustSection from "@/components/landing/TrustSection";

export default function HomePage() {
  return (
    <main>
      <RevealObserver />
      <SiteHeader />
      <HeroSection />
      <CapabilitiesSection />
      <AppHighlightSection />
      <ServicesSection />
      <ProcessSection />
      <CraftedSection />
      <PortfolioSection />
      <TechnologySection />
      <CollaborationSection />
      <FaqSection />
      <CtaSection />
      <TrustSection />
      <SiteFooter />
      <ScrollToTop />
    </main>
  );
}
