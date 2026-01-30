import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Link } from "react-router-dom";

const ritualSteps = [
  {
    number: "01",
    title: "Curate Your Coffret",
    description: "Select five samples from our collection. Each one is an invitation to discover.",
  },
  {
    number: "02",
    title: "The Settling Period",
    description: "Allow 14 days. Fragrance needs time to reveal its true character on your skin.",
  },
  {
    number: "03",
    title: "Commit with Credit",
    description: "When you find your signature, sample credits apply to your full bottle purchase.",
  },
];

export const SampleRitual = () => {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} id="ritual" className="relative py-32 px-6 overflow-hidden">
      {/* Background Accent */}
      <div className="absolute inset-0 bg-ink">
        <div className="absolute right-0 top-0 w-1/2 h-full bg-gradient-to-l from-burgundy/10 to-transparent" />
        <div className="absolute left-0 bottom-0 w-1/3 h-1/2 bg-gradient-to-tr from-gold/5 to-transparent" />
      </div>

      <div className="relative max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="text-caption text-gold uppercase tracking-widest mb-4"
            >
              The Ritual
            </motion.p>
            
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="font-serif text-display text-parchment mb-8"
            >
              Sample Before You Commit
            </motion.h2>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="font-sans text-body-lg text-muted-foreground mb-12"
            >
              Fine fragrance is not meant to be purchased blind. Our discovery program 
              transforms sampling into a curated journey—one where patience reveals truth 
              and commitment is rewarded.
            </motion.p>

            {/* Steps */}
            <div className="space-y-8">
              {ritualSteps.map((step, i) => (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.4 + i * 0.15, duration: 0.6 }}
                  className="flex gap-6"
                >
                  <span className="font-serif text-2xl text-gold">{step.number}</span>
                  <div>
                    <h4 className="font-serif text-lg text-parchment mb-1">{step.title}</h4>
                    <p className="font-sans text-sm text-muted-foreground">{step.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* CTA */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.9, duration: 0.6 }}
              className="mt-12"
            >
              <Link to="/ritual" className="btn-gold">
                Build Your Discovery Set — $60
              </Link>
              <p className="text-xs text-muted-foreground mt-3">
                Five 2ml samples, delivered in linen and wax.
              </p>
            </motion.div>
          </div>

          {/* Visual Element */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.3, duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="relative hidden lg:block"
          >
            {/* Decorative Box */}
            <div className="relative aspect-square max-w-md mx-auto">
              {/* Outer Border */}
              <div className="absolute inset-0 border border-gold/30 rounded-sm" />
              
              {/* Inner Border */}
              <div className="absolute inset-4 border border-parchment/10 rounded-sm" />
              
              {/* Center Content */}
              <div className="absolute inset-8 bg-ink-light/50 rounded-sm flex items-center justify-center">
                <div className="text-center">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
                    className="w-32 h-32 mx-auto mb-6 rounded-full border border-gold/20"
                    style={{
                      background: "conic-gradient(from 0deg, transparent, hsl(42 50% 59% / 0.2), transparent)",
                    }}
                  />
                  <p className="font-serif text-2xl text-parchment mb-2">5 Samples</p>
                  <p className="text-caption text-muted-foreground">Curated by You</p>
                </div>
              </div>

              {/* Corner Accents */}
              <div className="absolute top-0 left-0 w-8 h-8 border-t border-l border-gold" />
              <div className="absolute top-0 right-0 w-8 h-8 border-t border-r border-gold" />
              <div className="absolute bottom-0 left-0 w-8 h-8 border-b border-l border-gold" />
              <div className="absolute bottom-0 right-0 w-8 h-8 border-b border-r border-gold" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
