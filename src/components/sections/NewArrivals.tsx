import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Link } from "react-router-dom";
import { Star, ArrowRight } from "lucide-react";
import { getNewArrivals } from "@/data/fragrances";
import { useCart } from "@/contexts/CartContext";
import { useToast } from "@/hooks/use-toast";
import type { Fragrance } from "@/types";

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
      transition={{ delay: index * 0.1, duration: 0.5 }}
    >
      <Link to={`/atelier/${fragrance.id}`} className="group block">
        <div className="relative rounded-xl overflow-hidden bg-card border border-border hover:border-gold/30 hover:shadow-lg transition-all duration-300">
          <div className="relative aspect-[3/4] overflow-hidden">
            <img
              src={fragrance.image}
              alt={fragrance.name}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <span className="absolute top-3 left-3 text-[10px] font-semibold uppercase tracking-wider bg-foreground text-background px-2.5 py-1 rounded-full">
              New
            </span>

            {/* Quick Add overlay */}
            <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/60 to-transparent translate-y-full group-hover:translate-y-0 transition-transform duration-300">
              <button
                onClick={handleQuickAdd}
                className="w-full py-2.5 bg-white text-black text-sm font-medium rounded-lg hover:bg-gold hover:text-white transition-colors"
              >
                Quick Add   ${fragrance.price}
              </button>
            </div>
          </div>

          <div className="p-4">
            <p className="text-[11px] text-muted-foreground uppercase tracking-wider">{fragrance.house}</p>
            <h3 className="font-serif text-base text-foreground mt-1 group-hover:text-gold transition-colors">{fragrance.name}</h3>
            <p className="text-xs text-muted-foreground mt-1 line-clamp-1">{fragrance.description}</p>
            <div className="flex items-center justify-between mt-3">
              <span className="text-sm font-semibold text-foreground">From ${fragrance.sizes[0].price}</span>
              <div className="flex items-center gap-1">
                <Star className="w-3 h-3 fill-gold text-gold" />
                <span className="text-xs text-muted-foreground">{fragrance.rating} ({fragrance.reviewCount})</span>
              </div>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export const NewArrivals = () => {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const newArrivals = getNewArrivals();

  return (
    <section ref={ref} className="py-20 px-6 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-end justify-between mb-10">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5 }}
              className="text-xs font-medium text-gold uppercase tracking-widest mb-3"
            >
              Just Arrived
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-serif text-display text-foreground"
            >
              New Arrivals
            </motion.h2>
          </div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.3 }}
          >
            <Link to="/atelier?filter=new" className="hidden sm:inline-flex items-center gap-2 text-sm font-medium text-gold hover:underline">
              View All <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {newArrivals.map((f, i) => (
            <ProductCard key={f.id} fragrance={f} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};
