import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Package, Droplets, CreditCard } from "lucide-react";
import { SAMPLE_SET_PRICE } from "@/lib/constants";

const steps = [
  { icon: Droplets, title: "Pick 5 Samples", desc: "Choose any 5 fragrances from our collection. Mix styles to discover something new." },
  { icon: Package, title: "We Ship Them Free", desc: "Your samples arrive beautifully packaged. Give them a day to settle after shipping." },
  { icon: CreditCard, title: "Get Credit", desc: "Love one? Your sample cost goes toward the full bottle. No money wasted." },
];

export const SampleRitual = () => {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="py-20 px-6 bg-foreground text-background">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left */}
          <div>
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5 }}
              className="text-xs font-medium text-gold uppercase tracking-widest mb-3"
            >
              Try Before You Buy
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-serif text-display mb-5"
            >
              Not Sure Yet? Try Samples
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-body-lg opacity-70 mb-10 max-w-md"
            >
              Perfume reacts differently on everyone. Our sample discovery set 
              lets you wear each fragrance for a full day before committing.
            </motion.p>

            <div className="space-y-6 mb-10">
              {steps.map((step, i) => (
                <motion.div
                  key={step.title}
                  initial={{ opacity: 0, x: -15 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.3 + i * 0.1, duration: 0.5 }}
                  className="flex gap-4 items-start"
                >
                  <div className="shrink-0 w-10 h-10 rounded-full bg-gold/15 flex items-center justify-center">
                    <step.icon className="w-5 h-5 text-gold" />
                  </div>
                  <div>
                    <h3 className="text-base font-medium mb-0.5">{step.title}</h3>
                    <p className="text-sm opacity-60">{step.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.7, duration: 0.5 }}
              className="flex flex-col sm:flex-row items-start gap-4"
            >
              <Link
                to="/ritual"
                className="inline-flex items-center gap-2 px-8 py-3.5 bg-gold text-foreground font-medium rounded-md text-sm hover:bg-gold/90 transition-colors"
              >
                Get Your Sample Set — ${SAMPLE_SET_PRICE} <ArrowRight className="w-4 h-4" />
              </Link>
              <p className="text-xs opacity-50">
                Five 2ml samples · Free shipping · Credit toward full bottles
              </p>
            </motion.div>
          </div>

          {/* Right: Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="hidden lg:block"
          >
            <div className="relative">
              <div className="grid grid-cols-5 gap-3">
                {[1, 2, 3, 4, 5].map((n) => (
                  <motion.div
                    key={n}
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.5 + n * 0.1, duration: 0.5 }}
                    className="aspect-[1/2.5] rounded-xl bg-gradient-to-b from-gold/20 to-gold/5 border border-gold/20 flex flex-col items-center justify-end p-3"
                  >
                    <div className="w-2 h-2 rounded-full bg-gold/50 mb-2" />
                    <div className="w-full h-px bg-gold/20" />
                    <p className="text-[10px] text-gold/60 mt-2 uppercase tracking-wider">
                      {n === 1 ? "2ml" : ""}
                    </p>
                  </motion.div>
                ))}
              </div>
              <div className="mt-6 text-center">
                <p className="font-serif text-xl text-gold/80">5 Samples, Your Choice</p>
                <p className="text-xs opacity-40 mt-1">Curated by you, delivered to your door</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
