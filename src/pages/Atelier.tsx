import { Navigation } from "@/components/layout/Navigation";
import { Footer } from "@/components/sections/Footer";
import { SEO } from "@/components/common/SEO";
import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Link, useParams, Navigate } from "react-router-dom";
import { fragrances, fragranceFamilies, getFragrancesByFamily, getFragranceById } from "@/data/fragrances";
import { useCart } from "@/contexts/CartContext";
import { useToast } from "@/hooks/use-toast";
import { SAMPLE_PRICE } from "@/lib/constants";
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

const NoteBar = ({ label, value, max = 14 }: { label: string; value: number; max?: number }) => (
  <div>
    <div className="flex justify-between mb-1">
      <span className="text-xs text-parchment/60 uppercase tracking-wider">{label}</span>
      <span className="text-xs text-gold">{value}/{max}</span>
    </div>
    <div className="h-1 bg-parchment/10 rounded-full overflow-hidden">
      <motion.div
        className="h-full bg-gradient-to-r from-gold to-saffron rounded-full"
        initial={{ width: 0 }}
        animate={{ width: `${(value / max) * 100}%` }}
        transition={{ duration: 1, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
      />
    </div>
  </div>
);

const FragranceDetail = ({ fragrance }: { fragrance: Fragrance }) => {
  const { addToCart } = useCart();
  const { toast } = useToast();

  const handleAddToCart = (type: "full-bottle" | "sample") => {
    addToCart(fragrance, type);
    toast({
      title: type === "sample" ? "Sample Added" : "Added to Cart",
      description: `${fragrance.name} ${type === "sample" ? "sample" : "(50ml)"} has been added to your cart.`,
    });
  };

  return (
    <>
      <SEO
        title={`${fragrance.name} by ${fragrance.house}`}
        description={fragrance.description}
        keywords={`${fragrance.name}, ${fragrance.house}, ${fragrance.family} fragrance, luxury perfume`}
      />
      <main className="min-h-screen bg-ink">
        <div className="vignette" />
        <Navigation />

        <section className="pt-32 pb-20 px-6">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4 }}
            >
              <Link
                to="/atelier"
                className="text-caption text-gold uppercase tracking-widest hover:text-gold-bright transition-colors inline-flex items-center gap-2 mb-12"
              >
                ← Back to Collection
              </Link>
            </motion.div>

            <div className="grid lg:grid-cols-2 gap-16 items-start">
              {/* Image */}
              <motion.div
                initial={{ opacity: 0, x: -40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="aspect-[3/4] rounded-sm overflow-hidden sticky top-32"
              >
                <img
                  src={fragrance.image}
                  alt={`${fragrance.name} by ${fragrance.house}`}
                  className="w-full h-full object-cover"
                />
              </motion.div>

              {/* Details */}
              <motion.div
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              >
                <span className="text-xs px-3 py-1 border border-gold/30 text-gold rounded-sm">
                  {fragrance.family}
                </span>

                <p className="text-caption text-gold/80 uppercase tracking-widest mt-6 mb-2">
                  {fragrance.house}
                </p>

                <h1 className="font-serif text-display text-parchment mb-4">
                  {fragrance.name}
                </h1>

                <p className="font-serif text-xl text-parchment/70 italic mb-8">
                  "{fragrance.description}"
                </p>

                {/* Note Pyramid */}
                <div className="mb-10 p-6 border border-parchment/10 rounded-sm">
                  <h3 className="text-caption text-gold uppercase tracking-widest mb-6">Note Pyramid</h3>
                  <div className="space-y-5">
                    <div>
                      <p className="text-xs text-parchment/50 uppercase tracking-wider mb-2">Top Notes</p>
                      <div className="flex flex-wrap gap-2">
                        {fragrance.notes.top.map((note) => (
                          <span key={note} className="px-3 py-1 text-sm border border-parchment/15 text-parchment/80 rounded-sm">
                            {note}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div>
                      <p className="text-xs text-parchment/50 uppercase tracking-wider mb-2">Heart Notes</p>
                      <div className="flex flex-wrap gap-2">
                        {fragrance.notes.heart.map((note) => (
                          <span key={note} className="px-3 py-1 text-sm border border-gold/20 text-gold/80 rounded-sm">
                            {note}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div>
                      <p className="text-xs text-parchment/50 uppercase tracking-wider mb-2">Base Notes</p>
                      <div className="flex flex-wrap gap-2">
                        {fragrance.notes.base.map((note) => (
                          <span key={note} className="px-3 py-1 text-sm border border-parchment/15 text-parchment/80 rounded-sm">
                            {note}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Performance */}
                <div className="mb-10 space-y-4">
                  <NoteBar label="Sillage" value={fragrance.sillage} max={10} />
                  <NoteBar label="Longevity" value={fragrance.longevity} max={14} />
                </div>

                {/* Price & Actions */}
                <div className="border-t border-parchment/10 pt-8">
                  <div className="flex items-baseline gap-4 mb-6">
                    <span className="font-serif text-3xl text-parchment">${fragrance.price}</span>
                    <span className="text-sm text-muted-foreground">50ml Eau de Parfum</span>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-4">
                    <button
                      onClick={() => handleAddToCart("full-bottle")}
                      className="btn-gold flex-1"
                    >
                      Add to Cart
                    </button>
                    <button
                      onClick={() => handleAddToCart("sample")}
                      className="btn-bloom flex-1"
                    >
                      Try Sample — ${SAMPLE_PRICE}
                    </button>
                  </div>

                  <p className="text-xs text-muted-foreground text-center mt-4">
                    Free shipping over $150 • Sample credit applies to full bottles
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        <Footer />
      </main>
    </>
  );
};

const Atelier = () => {
  const { id } = useParams();
  const [selectedFamily, setSelectedFamily] = useState("All");
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  if (id) {
    const fragrance = getFragranceById(id);
    if (!fragrance) return <Navigate to="/atelier" replace />;
    return <FragranceDetail fragrance={fragrance} />;
  }

  const filteredFragrances = getFragrancesByFamily(selectedFamily);

  return (
    <>
      <SEO
        title="The Atelier - Ethiopian Luxury Fragrances"
        description="Explore our collection rooted in Ethiopian aromatic heritage. Frankincense, myrrh, and indigenous botanicals distilled into contemporary perfumery."
        keywords="Ethiopian perfume, frankincense fragrance, myrrh, luxury perfume, niche fragrance, Ethiopian aromatics"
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
            Ethiopian aromatics distilled with contemporary precision. Each composition 
            draws from the ancient incense traditions of the Horn of Africa.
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
