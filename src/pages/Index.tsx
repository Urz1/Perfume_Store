import { Navigation } from "@/components/layout/Navigation";
import { HeroSection } from "@/components/sections/HeroSection";
import { OlfactoryCompass } from "@/components/sections/OlfactoryCompass";
import { FeaturedFragrances } from "@/components/sections/FeaturedFragrances";
import { SampleRitual } from "@/components/sections/SampleRitual";
import { Footer } from "@/components/sections/Footer";
import { SEO } from "@/components/common/SEO";

const Index = () => {
  return (
    <>
      <SEO 
        description="Discover luxury fragrances that speak to memory. Each scent is an invitation to remember—or to create moments worth remembering."
        keywords="luxury perfume, niche fragrance, olfactory compass, fragrance discovery, artisan perfume"
      />
      <main className="min-h-screen bg-ink">
      {/* Subtle Vignette Effect */}
      <div className="vignette" />
      
      {/* Navigation */}
      <Navigation />
      
      {/* Hero */}
      <HeroSection />
      
      {/* Olfactory Compass - Discovery Engine */}
      <OlfactoryCompass />
      
      {/* Featured Fragrances */}
      <FeaturedFragrances />
      
      {/* Sample Ritual */}
      <SampleRitual />
      
      {/* Footer */}
      <Footer />
    </main>
    </>
  );
};

export default Index;
