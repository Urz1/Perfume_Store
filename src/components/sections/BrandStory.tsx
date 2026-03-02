import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Package, Heart, Award } from "lucide-react";

const values = [
  {
    icon: Package,
    title: "Curated, Not Mass-Produced",
    text: "Every fragrance in our collection is hand-selected by our team. We test hundreds to bring you only the best.",
  },
  {
    icon: Heart,
    title: "Try Before You Commit",
    text: "Our sample program lets you live with a fragrance before buying. No more blind purchases.",
  },
  {
    icon: Award,
    title: "Only Authentic Products",
    text: "We source directly from the houses. Every bottle is 100% genuine with full traceability.",
  },
];

export const BrandStory = () => {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="py-20 px-6 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Story */}
          <div>
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5 }}
              className="text-xs font-medium text-gold uppercase tracking-widest mb-3"
            >
              Our Story
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-serif text-display text-foreground mb-6"
            >
              Why We Exist
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-body-lg text-muted-foreground mb-4 leading-relaxed"
            >
              We started because buying perfume shouldn't be complicated. 
              Walking into a department store and spraying 20 fragrances on paper 
              strips doesn't help anyone find their signature scent.
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="text-muted-foreground mb-8 leading-relaxed"
            >
              So we built something better: a curated collection of the world's 
              finest fragrances, a try-before-you-buy sample program, and a team 
              that actually cares about helping you find the right scent. 
              Based in Addis Ababa, serving fragrance lovers everywhere.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <Link to="/perfumers" className="inline-flex items-center gap-2 text-sm font-medium text-gold hover:underline">
                Meet the Team <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
          </div>

          {/* Right: Values */}
          <div className="space-y-6">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, x: 20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.3 + i * 0.12, duration: 0.5 }}
                className="flex gap-5 p-5 rounded-xl bg-card border border-border"
              >
                <div className="shrink-0 w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center">
                  <v.icon className="w-5 h-5 text-gold" />
                </div>
                <div>
                  <h3 className="font-serif text-lg text-foreground mb-1">{v.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{v.text}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
