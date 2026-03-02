import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Sparkles } from "lucide-react";

export const OlfactoryCompass = () => {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="py-20 px-6 bg-background">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="relative rounded-2xl border border-border bg-card overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-gold/[0.03] to-transparent" />
          <div className="relative grid md:grid-cols-2 gap-8 p-8 md:p-12 items-center">
            {/* Left */}
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-gold/10 text-gold text-xs font-medium mb-5">
                <Sparkles className="w-3.5 h-3.5" />
                Personalized for You
              </div>
              <h2 className="font-serif text-heading text-foreground mb-4">
                Not Sure Where to Start?
              </h2>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                Take our quick scent quiz   pick your vibes, tell us when you'll 
                wear it, and we'll match you with fragrances you'll love. 
                Takes 2 minutes.
              </p>
              <Link to="/compass" className="btn-gold inline-flex items-center gap-2">
                Take the Scent Quiz <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Right: Visual */}
            <div className="hidden md:flex justify-center">
              <div className="grid grid-cols-2 gap-3 max-w-[240px]">
                {["Cozy", "Fresh", "Bold", "Romantic"].map((mood, i) => (
                  <motion.div
                    key={mood}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ delay: 0.4 + i * 0.1, duration: 0.4 }}
                    className="aspect-square rounded-xl border border-border bg-muted/50 flex items-center justify-center text-sm font-serif text-foreground/70"
                  >
                    {mood}
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
