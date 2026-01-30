import { Navigation } from "@/components/layout/Navigation";
import { Footer } from "@/components/sections/Footer";
import { SEO } from "@/components/common/SEO";
import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { fragrances, fragranceFamilies, getFragrancesByFamily } from "@/data/fragrances";
import { useCart } from "@/contexts/CartContext";
import type { Fragrance } from "@/types";

const FragranceCard = ({ 
  fragrance, 
  index,
  isHovered,
  onHover 
}: { 
  fragrance: Fragrance; 
  index: number;
  isHovered: boolean;
  onHover: (hovered: boolean) => void;
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(cardRef, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 60 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      onMouseEnter={() => onHover(true)}
      onMouseLeave={() => onHover(false)}
      className="group relative"
    >
      <Link to={`/atelier/${fragrance.id}`} className="block">
        <div className="card-atmospheric rounded-sm overflow-hidden">
          <div className="relative aspect-[3/4] overflow-hidden">
            <motion.img
              src={fragrance.image}
              alt={`${fragrance.name} by ${fragrance.house}`}
              className="w-full h-full object-cover"
              animate={{ scale: isHovered ? 1.05 : 1 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            />
            
            <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent opacity-80" />
            
            <div className="absolute inset-0 p-6 flex flex-col justify-end">
              <motion.span 
                className="text-xs px-2 py-1 border border-gold/30 text-gold/80 rounded-sm self-start mb-3"
              >
                {fragrance.family}
              </motion.span>
              
              <motion.p 
                className="text-caption text-gold/80 uppercase mb-2"
                animate={{ y: isHovered ? -4 : 0 }}
                transition={{ duration: 0.4 }}
              >
                {fragrance.house}
              </motion.p>
              
              <motion.h3 
                className="font-serif text-heading text-parchment mb-3"
                animate={{ y: isHovered ? -4 : 0 }}
                transition={{ duration: 0.4, delay: 0.05 }}
              >
                {fragrance.name}
              </motion.h3>
              
              <motion.p 
                className="font-serif text-sm text-parchment/70 italic mb-4"
                animate={{ y: isHovered ? -4 : 0, opacity: isHovered ? 1 : 0.8 }}
                transition={{ duration: 0.4, delay: 0.1 }}
              >
                "{fragrance.description}"
              </motion.p>

              <div className="flex items-center justify-between">
                <span className="font-sans text-sm text-parchment/60">
                  ${fragrance.price}
                </span>
                <motion.span
                  className="text-caption text-gold uppercase tracking-wider"
                  animate={{ x: isHovered ? 4 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  Explore →
                </motion.span>
              </div>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

const Atelier = () => {
  const [selectedFamily, setSelectedFamily] = useState("All");
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const { addToCart } = useCart();

  const filteredFragrances = getFragrancesByFamily(selectedFamily);

  return (
    <>
      <SEO 
        title="The Atelier - Luxury Fragrances"
        description="Explore our collection of artisan fragrances. Each composition is a meditation on memory, crafted without compromise."
        keywords="luxury perfume collection, niche fragrance, oriental perfume, woody fragrance"
      />
      <main className="min-h-screen bg-ink">
      <div className="vignette" />
      <Navigation />
      
      {/* Hero */}
      <section className="pt-40 pb-20 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-caption text-gold uppercase tracking-widest mb-4"
          >
            The Atelier
          </motion.p>
          
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-serif text-display-lg text-parchment mb-6"
          >
            Our Collection
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-sans text-body-lg text-muted-foreground max-w-2xl mx-auto"
          >
            Each composition is a meditation on memory, crafted without compromise 
            by master perfumers who understand that fragrance is the invisible art.
          </motion.p>
        </div>
      </section>

      {/* Filters */}
      <section className="px-6 pb-12">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="flex flex-wrap justify-center gap-4"
          >
            {fragranceFamilies.map((family) => (
              <button
                key={family}
                onClick={() => setSelectedFamily(family)}
                className={`px-6 py-2 text-sm uppercase tracking-wider transition-all duration-300 border rounded-sm ${
                  selectedFamily === family
                    ? "border-gold bg-gold/10 text-gold"
                    : "border-parchment/20 text-parchment/60 hover:border-parchment/40 hover:text-parchment"
                }`}
              >
                {family}
              </button>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Grid */}
      <section className="px-6 pb-32">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredFragrances.map((fragrance, i) => (
              <FragranceCard
                key={fragrance.id}
                fragrance={fragrance}
                index={i}
                isHovered={hoveredIndex === i}
                onHover={(hovered) => setHoveredIndex(hovered ? i : null)}
              />
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
    </>
  );
};

export default Atelier;
