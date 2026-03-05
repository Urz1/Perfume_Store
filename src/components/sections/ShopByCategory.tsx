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
    iconBg: "bg-amber-100 dark:bg-amber-500/20",
    iconColor: "text-amber-700 dark:text-amber-400",
  },
  {
    name: "Floral",
    description: "Elegant, romantic, and timeless",
    icon: Flower2,
    href: "/atelier?family=floral",
    iconBg: "bg-rose-100 dark:bg-rose-500/20",
    iconColor: "text-rose-700 dark:text-rose-400",
  },
  {
    name: "Woody",
    description: "Grounded, confident, and refined",
    icon: TreePine,
    href: "/atelier?family=woody",
    iconBg: "bg-emerald-100 dark:bg-emerald-500/20",
    iconColor: "text-emerald-800 dark:text-emerald-400",
  },
  {
    name: "Smoky",
    description: "Bold, mysterious, and unforgettable",
    icon: Flame,
    href: "/atelier?family=smoky",
    iconBg: "bg-stone-200 dark:bg-stone-500/20",
    iconColor: "text-stone-700 dark:text-stone-300",
  },
  {
    name: "Fresh",
    description: "Clean, bright, and energizing",
    icon: Droplets,
    href: "/atelier?family=fresh",
    iconBg: "bg-sky-100 dark:bg-sky-500/20",
    iconColor: "text-sky-700 dark:text-sky-400",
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
                className="group flex flex-col h-full min-h-[180px] p-6 rounded-xl border border-amber-200/60 dark:border-border bg-amber-50/50 dark:bg-card hover:border-gold/50 hover:bg-amber-50 dark:hover:bg-card hover:shadow-md transition-all duration-300 text-center"
              >
                <div className={`shrink-0 w-14 h-14 mx-auto mb-4 rounded-full ${cat.iconBg} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                  <cat.icon className={`w-6 h-6 ${cat.iconColor} group-hover:text-gold transition-colors`} />
                </div>
                <h3 className="font-serif text-lg text-foreground group-hover:text-gold transition-colors mb-2 shrink-0">
                  {cat.name}
                </h3>
                <p className="text-sm text-amber-900/70 dark:text-muted-foreground line-clamp-2 min-h-[2.5rem] flex items-center justify-center">
                  {cat.description}
                </p>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
