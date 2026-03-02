import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Link } from "react-router-dom";
import { Star, ArrowRight, ShoppingBag } from "lucide-react";
import { fragrances } from "@/data/fragrances";
import { useCart } from "@/contexts/CartContext";
import { useToast } from "@/hooks/use-toast";
import type { Fragrance } from "@/types";

const featured = fragrances.slice(0, 8);

const ProductCard = ({ fragrance, index }: { fragrance: Fragrance; index: number }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(cardRef, { once: true, margin: "-40px" });
  const { addToCart } = useCart();
  const { toast } = useToast();

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(fragrance, "full-bottle");
    toast({ title: "Added to Cart", description: `${fragrance.name} has been added to your cart.` });
  };

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.08, duration: 0.5 }}
    >
      <Link to={`/atelier/${fragrance.id}`} className="group block">
        <div className="relative rounded-xl overflow-hidden bg-card border border-border hover:border-gold/30 hover:shadow-lg transition-all duration-300">
          {/* Image */}
          <div className="relative aspect-[3/4] overflow-hidden">
            <img
              src={fragrance.image}
              alt={fragrance.name}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />

            {/* Badges */}
            <div className="absolute top-3 left-3 flex flex-col gap-1.5">
              {fragrance.isBestseller && (
                <span className="text-[10px] font-semibold uppercase tracking-wider bg-gold text-white px-2.5 py-0.5 rounded-full">
                  Bestseller
                </span>
              )}
              {fragrance.isNew && (
                <span className="text-[10px] font-semibold uppercase tracking-wider bg-foreground text-background px-2.5 py-0.5 rounded-full">
                  New
                </span>
              )}
            </div>

            {/* Quick Add overlay */}
            <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/60 to-transparent translate-y-full group-hover:translate-y-0 transition-transform duration-300">
              <button
                onClick={handleQuickAdd}
                className="w-full py-2.5 bg-white text-black text-sm font-medium rounded-lg hover:bg-gold hover:text-white transition-colors flex items-center justify-center gap-2"
              >
                <ShoppingBag className="w-4 h-4" />
                Add to Cart   ${fragrance.price}
              </button>
            </div>
          </div>

          {/* Info */}
          <div className="p-4">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-[11px] text-muted-foreground uppercase tracking-wider">{fragrance.house}</span>
              <span className="text-muted-foreground/30">·</span>
              <span className="text-[11px] text-muted-foreground capitalize">{fragrance.family}</span>
            </div>
            <h3 className="font-serif text-base text-foreground group-hover:text-gold transition-colors">
              {fragrance.name}
            </h3>
            <div className="flex items-center justify-between mt-2.5">
              <div>
                <span className="text-sm font-semibold text-foreground">${fragrance.price}</span>
                <span className="text-xs text-muted-foreground ml-1.5">/ 50ml</span>
              </div>
              <div className="flex items-center gap-1">
                <Star className="w-3 h-3 fill-gold text-gold" />
                <span className="text-xs text-muted-foreground">{fragrance.rating}</span>
                <span className="text-xs text-muted-foreground/50">({fragrance.reviewCount})</span>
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
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="py-20 px-6 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-end justify-between mb-10">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5 }}
              className="text-xs font-medium text-gold uppercase tracking-widest mb-3"
            >
              Our Collection
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-serif text-display text-foreground"
            >
              Featured Fragrances
            </motion.h2>
          </div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.3 }}
          >
            <Link to="/atelier" className="hidden sm:inline-flex items-center gap-2 text-sm font-medium text-gold hover:underline">
              View All <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-6">
          {featured.map((fragrance, i) => (
            <ProductCard key={fragrance.id} fragrance={fragrance} index={i} />
          ))}
        </div>

        <div className="text-center mt-10 sm:hidden">
          <Link to="/atelier" className="btn-bloom inline-flex items-center gap-2">
            View All Fragrances <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
};
