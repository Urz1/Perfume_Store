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
        description="Ethiopian aromatics distilled into contemporary perfumery. From the land of frankincense and myrrh — where scent is heritage, memory, and art."
        keywords="Ethiopian perfume, frankincense, myrrh, niche fragrance, Ethiopian aromatics, luxury perfume, Horn of Africa"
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
