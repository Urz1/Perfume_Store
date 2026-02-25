import { Navigation } from "@/components/layout/Navigation";
import { Footer } from "@/components/sections/Footer";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Link } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";

const steps = [
  {
    number: "01",
    title: "Return Your Empty",
    description: "Send back your empty bottle using our prepaid label. We handle the logistics.",
  },
  {
    number: "02",
    title: "Receive Credit",
    description: "Earn 15% credit toward your next purchase. More for vintage or limited editions.",
  },
  {
    number: "03",
    title: "We Recycle",
    description: "Your bottle is professionally cleaned and recycled. Glass becomes glass again.",
  },
];

const Refill = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });
  const { toast } = useToast();

  return (
    <main className="min-h-screen bg-ink">
      <div className="vignette" />
      <Navigation />
      
      {/* Hero */}
      <section className="pt-40 pb-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-caption text-gold uppercase tracking-widest mb-4"
          >
            Circular Luxury
          </motion.p>
          
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-serif text-display-lg text-parchment mb-6"
          >
            The Refill Program
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-sans text-body-lg text-muted-foreground max-w-2xl mx-auto"
          >
            Ethiopia's Boswellia trees are tapped in cycles, resting for years between harvests. 
            We honor that same principle — return your empties, receive credit, and know that luxury can be circular.
          </motion.p>
        </div>
      </section>

      {/* Steps */}
      <section ref={sectionRef} className="px-6 pb-20">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-3 gap-12">
            {steps.map((step, i) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.2 + i * 0.15, duration: 0.6 }}
                className="text-center"
              >
                <span className="font-serif text-5xl text-gold block mb-6">{step.number}</span>
                <h3 className="font-serif text-xl text-parchment mb-4">{step.title}</h3>
                <p className="text-muted-foreground">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="px-6 pb-20 bg-ink-light/50">
        <div className="max-w-6xl mx-auto py-20">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            {[
              { value: "12,000+", label: "Bottles Recycled" },
              { value: "95%", label: "Glass Recovery Rate" },
              { value: "15%", label: "Credit Per Return" },
              { value: "0", label: "Bottles in Landfills" },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <span className="font-serif text-4xl text-gold block mb-2">{stat.value}</span>
                <span className="text-sm text-muted-foreground">{stat.label}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 pb-32">
        <div className="max-w-2xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-serif text-2xl text-parchment mb-4">
              Ready to Return?
            </h2>
            <p className="text-muted-foreground mb-8">
              Sign in to generate your prepaid shipping label and start earning credits.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => toast({ title: "Returns Portal Coming Soon", description: "Our returns system is being finalized. Please contact us for immediate assistance." })}
                className="btn-bloom"
              >Start a Return</button>
              <Link to="/contact" className="btn-gold">Questions?</Link>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default Refill;
