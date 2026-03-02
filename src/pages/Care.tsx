import { Navigation } from "@/components/layout/Navigation";
import { Footer } from "@/components/sections/Footer";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Link } from "react-router-dom";

const careTips = [
  {
    category: "Storage",
    tips: [
      {
        title: "Keep Away from Light",
        description: "UV rays degrade fragrance molecules. Store in a dark drawer or closet, never on a windowsill.",
      },
      {
        title: "Maintain Cool Temperature",
        description: "Heat accelerates oxidation. Room temperature (65-70°F) is ideal. Never store in bathrooms.",
      },
      {
        title: "Original Packaging",
        description: "The box isn't just for aesthetics it provides additional protection from light and temperature.",
      },
    ],
  },
  {
    category: "Application",
    tips: [
      {
        title: "Pulse Points",
        description: "Wrists, neck, behind ears. Heat from blood flow helps diffuse the scent naturally.",
      },
      {
        title: "Don't Rub",
        description: "Rubbing wrists together crushes the top notes. Spray and let it settle.",
      },
      {
        title: "Hair & Fabric",
        description: "Spray on hair from a distance. For fabric, test in an inconspicuous area first oils can stain.",
      },
    ],
  },
  {
    category: "Longevity",
    tips: [
      {
        title: "Moisturize First",
        description: "Fragrance lasts longer on hydrated skin. Apply unscented lotion before spraying.",
      },
      {
        title: "Layer Strategically",
        description: "Matching body wash or lotion can extend wear time by hours.",
      },
      {
        title: "Seasonal Adjustment",
        description: "Use less in summer (heat makes scent stronger) and a bit more in winter.",
      },
    ],
  },
];

const Care = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero */}
      <section className="pt-[120px] pb-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-caption text-gold uppercase tracking-widest mb-4"
          >
            Tips & Guides
          </motion.p>
          
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-serif text-display-lg text-foreground mb-6"
          >
            How to Care for Your Fragrance
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-sans text-body-lg text-muted-foreground max-w-2xl mx-auto"
          >
            A few simple tips to make your fragrance last longer 
            and smell its best every time you wear it.
          </motion.p>
        </div>
      </section>

      {/* Care Sections */}
      <section ref={sectionRef} className="px-6 pb-32">
        <div className="max-w-5xl mx-auto">
          {careTips.map((section, sectionIndex) => (
            <motion.div
              key={section.category}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: sectionIndex * 0.2, duration: 0.6 }}
              className="mb-16 last:mb-0"
            >
              <h2 className="font-serif text-2xl text-gold mb-8 pb-4 border-b border-border">
                {section.category}
              </h2>
              
              <div className="grid md:grid-cols-3 gap-8">
                {section.tips.map((tip, tipIndex) => (
                  <motion.div
                    key={tip.title}
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: sectionIndex * 0.2 + tipIndex * 0.1, duration: 0.6 }}
                    className="p-6 border border-border rounded-sm"
                  >
                    <h3 className="font-serif text-lg text-foreground mb-3">{tip.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{tip.description}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* FAQ Teaser */}
      <section className="px-6 pb-32 bg-card/50">
        <div className="max-w-2xl mx-auto py-20 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-serif text-2xl text-foreground mb-4">
              Still Have Questions?
            </h2>
            <p className="text-muted-foreground mb-8">
              Our team is happy to help with any questions about 
              your fragrance. Just reach out!
            </p>
            <Link to="/contact" className="btn-bloom">Get in Touch</Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default Care;
