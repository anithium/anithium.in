import SiteHeader from "@/components/layout/site-header";
import SiteFooter from "@/components/layout/site-footer";
import HeroSection from "@/components/sections/hero-section";
import PointOfViewSection from "@/components/sections/point-of-view-section";
import CapabilitiesSection from "@/components/sections/capabilities-section";
import ApproachSection from "@/components/sections/approach-section";
import AboutSection from "@/components/sections/about-section";
import ContactSection from "@/components/sections/contact-section";

export default function HomePage() {
  return (
    <>
      <a href="#main-content" className="skip-link">Skip to content</a>
      <main id="main-content" className="site-shell">
        <SiteHeader />
        <HeroSection />
        <PointOfViewSection />
        <CapabilitiesSection />
        <ApproachSection />
        <AboutSection />
        <ContactSection />
        <SiteFooter />
      </main>
    </>
  );
}
