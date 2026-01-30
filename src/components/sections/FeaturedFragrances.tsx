import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { fragrances } from "@/data/fragrances";
import type { Fragrance } from "@/types";

import type { Fragrance } from "@/types";

// Featured selection (first 3 fragrances)
const featuredFragrances = fragrances.slice(0, 3);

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
      transition={{ delay: index * 0.2, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      onMouseEnter={() => onHover(true)}
      onMouseLeave={() => onHover(false)}
      className="group relative"
    >
      <Link to={`/atelier/${fragrance.id}`} className="block">
        <div className="card-atmospheric rounded-sm overflow-hidden">
          {/* Image Container */}
          <div className="relative aspect-[3/4] overflow-hidden">
            <motion.img
              src={fragrance.image}
              alt={`${fragrance.name} by ${fragrance.house} - ${fragrance.description}`}
              className="w-full h-full object-cover"
              animate={{ scale: isHovered ? 1.05 : 1 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            />
            
            {/* Overlay Gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent opacity-80" />
            
            {/* Content Overlay */}
            <div className="absolute inset-0 p-6 flex flex-col justify-end">
              {/* House */}
              <motion.p 
                className="text-caption text-gold/80 uppercase mb-2"
                animate={{ y: isHovered ? -4 : 0 }}
                transition={{ duration: 0.4 }}
              >
                {fragrance.house}
              </motion.p>
              
              {/* Name */}
              <motion.h3 
                className="font-serif text-heading text-parchment mb-3"
                animate={{ y: isHovered ? -4 : 0 }}
                transition={{ duration: 0.4, delay: 0.05 }}
              >
                {fragrance.name}
              </motion.h3>
              
              {/* Description */}
              <motion.p 
                className="font-serif text-sm text-parchment/70 italic mb-4"
                animate={{ y: isHovered ? -4 : 0, opacity: isHovered ? 1 : 0.8 }}
                transition={{ duration: 0.4, delay: 0.1 }}
              >
                "{fragrance.description}"
              </motion.p>

              {/* Notes Preview */}
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: isHovered ? 1 : 0, height: isHovered ? "auto" : 0 }}
                transition={{ duration: 0.4 }}
                className="overflow-hidden"
              >
                <div className="flex flex-wrap gap-2 mb-4">
                  {fragrance.notes.heart.map((note) => (
                    <span
                      key={note}
                      className="text-xs px-2 py-1 border border-gold/30 text-gold/80 rounded-sm"
                    >
                      {note}
                    </span>
                  ))}
                </div>
              </motion.div>

              {/* Price & CTA */}
              <div className="flex items-center justify-between">
                <span className="font-sans text-sm text-parchment/60">
                  ${fragrance.price}
                </span>
                <motion.span
                  className="text-caption text-gold uppercase tracking-wider group-hover:underline"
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

export const FeaturedFragrances = () => {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section ref={ref} id="atelier" className="relative py-32 px-6 bg-ink-light">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between mb-16 gap-8">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="text-caption text-gold uppercase tracking-widest mb-4"
            >
              The Atelier
            </motion.p>
            
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="font-serif text-display text-parchment"
            >
              Signature Compositions
            </motion.h2>
          </div>
          
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            <Link to="/atelier" className="nav-link self-start lg:self-auto">
              View All Fragrances
            </Link>
          </motion.div>
        </div>

        {/* Fragrance Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredFragrances.map((fragrance, i) => (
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
  );
};
