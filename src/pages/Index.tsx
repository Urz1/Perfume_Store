import { Navigation } from "@/components/layout/Navigation";
import { HeroSection } from "@/components/sections/HeroSection";
import { ShopByCategory } from "@/components/sections/ShopByCategory";
import { FeaturedFragrances } from "@/components/sections/FeaturedFragrances";
import { NewArrivals } from "@/components/sections/NewArrivals";
import { OlfactoryCompass } from "@/components/sections/OlfactoryCompass";
import { SampleRitual } from "@/components/sections/SampleRitual";
import { BrandStory } from "@/components/sections/BrandStory";
import { Testimonials } from "@/components/sections/Testimonials";
import { Footer } from "@/components/sections/Footer";
import { SEO } from "@/components/common/SEO";

const Index = () => {
  return (
    <>
      <SEO
        description="Find your perfect fragrance. We curate the best perfumes from around the world   try samples, discover your signature scent, and shop with confidence."
        keywords="luxury perfume, buy perfume online, fragrance samples, niche fragrance, signature scent"
      />
      <main className="min-h-screen bg-background">
        <Navigation />
        <HeroSection />
        <ShopByCategory />
        <FeaturedFragrances />
        <OlfactoryCompass />
        <NewArrivals />
        <SampleRitual />
        <BrandStory />
        <Testimonials />
        <Footer />
      </main>
    </>
  );
};

export default Index;
