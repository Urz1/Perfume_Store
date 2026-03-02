import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Link } from "react-router-dom";
import { Sparkles, Flower2, TreePine, Flame, Droplets } from "lucide-react";

const categories = [
  {
    name: "Oriental",
    description: "Warm, spicy, and seductive",
    icon: Sparkles,
    href: "/atelier?family=oriental",
    color: "from-amber-500/10 to-orange-500/5",
  },
  {
    name: "Floral",
    description: "Elegant, romantic, and timeless",
    icon: Flower2,
    href: "/atelier?family=floral",
    color: "from-pink-500/10 to-rose-500/5",
  },
  {
    name: "Woody",
    description: "Grounded, confident, and refined",
    icon: TreePine,
    href: "/atelier?family=woody",
    color: "from-emerald-500/10 to-green-500/5",
  },
  {
    name: "Smoky",
    description: "Bold, mysterious, and unforgettable",
    icon: Flame,
    href: "/atelier?family=smoky",
    color: "from-slate-500/10 to-gray-500/5",
  },
  {
    name: "Fresh",
    description: "Clean, bright, and energizing",
    icon: Droplets,
    href: "/atelier?family=fresh",
    color: "from-sky-500/10 to-cyan-500/5",
  },
];

export const ShopByCategory = () => {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="py-20 px-6 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="text-xs font-medium text-gold uppercase tracking-widest mb-3"
          >
            Browse by Fragrance Family
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-serif text-display text-foreground"
          >
            Shop by Category
          </motion.h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.name}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 + i * 0.08, duration: 0.5 }}
            >
              <Link
                to={cat.href}
                className="group block p-6 rounded-xl border border-border bg-card hover:border-gold/40 hover:shadow-lg transition-all duration-300 text-center"
              >
                <div className={`w-14 h-14 mx-auto mb-4 rounded-full bg-gradient-to-br ${cat.color} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                  <cat.icon className="w-6 h-6 text-foreground/70 group-hover:text-gold transition-colors" />
                </div>
                <h3 className="font-serif text-lg text-foreground group-hover:text-gold transition-colors mb-1">
                  {cat.name}
                </h3>
                <p className="text-xs text-muted-foreground">{cat.description}</p>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
