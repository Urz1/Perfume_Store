import { Navigation } from "@/components/layout/Navigation";
import { Footer } from "@/components/sections/Footer";
import { SEO } from "@/components/common/SEO";
import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "@/contexts/CartContext";
import { useToast } from "@/hooks/use-toast";
import { fragrances } from "@/data/fragrances";
import { SAMPLE_SET_PRICE } from "@/lib/constants";
import fragranceNoir from "@/assets/fragrance-noir.jpg";
import fragranceBlanc from "@/assets/fragrance-blanc.jpg";
import fragranceOud from "@/assets/fragrance-oud.jpg";

const samples = [
  { id: "lalibela-noir", name: "Lalibela Noir", house: "Bét Itan", image: fragranceNoir, family: "Oriental" },
  { id: "adey-abeba", name: "Adey Abeba", house: "Gannat Adey", image: fragranceBlanc, family: "Floral" },
  { id: "timiz-oud", name: "Timiz & Oud", house: "Maison Aksum", image: fragranceOud, family: "Woody" },
  { id: "itan-qeddus", name: "Itan Qeddus", house: "Bét Itan", image: fragranceNoir, family: "Smoky" },
  { id: "harar-morning", name: "Harar Morning", house: "Gannat Adey", image: fragranceBlanc, family: "Fresh" },
  { id: "axum-amber", name: "Axum Amber", house: "Maison Aksum", image: fragranceOud, family: "Oriental" },
];

const ritualSteps = [
  {
    number: "01",
    title: "Select Your Five",
    description: "Choose five samples that intrigue you. We encourage variety let curiosity guide you.",
  },
  {
    number: "02",
    title: "The Arrival",
    description: "Your coffret arrives wrapped in handwoven Ethiopian cotton. Allow 24 hours for the vials to rest after travel.",
  },
  {
    number: "03",
    title: "The Settling",
    description: "Wear each sample for a full day. Skin chemistry needs time 14 days to know the truth.",
  },
  {
    number: "04",
    title: "The Commitment",
    description: "When you find your signature, your sample credit applies to the full bottle purchase.",
  },
];

const Ritual = () => {
  const [selectedSamples, setSelectedSamples] = useState<string[]>([]);
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });
  const { addToCart } = useCart();
  const { toast } = useToast();
  const navigate = useNavigate();

  const handleCompleteSet = () => {
    selectedSamples.forEach((sampleId) => {
      const fragrance = fragrances.find((f) => f.id === sampleId);
      if (fragrance) addToCart(fragrance, "sample");
    });
    toast({
      title: "Discovery Set Added",
      description: `${selectedSamples.length} samples have been added to your cart.`,
    });
    navigate("/cart");
  };

  const toggleSample = (id: string) => {
    setSelectedSamples((prev) =>
      prev.includes(id)
        ? prev.filter((s) => s !== id)
        : prev.length < 5
          ? [...prev, id]
          : prev
    );
  };

  return (
    <>
    <SEO
      title="The Ritual - Sample Discovery Program"
      description="Fine fragrance is not meant to be purchased blind. Our discovery program transforms sampling into a curated journey."
    />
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
            The Ritual
          </motion.p>
          
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-serif text-display-lg text-parchment mb-6"
          >
            The Sample Discovery Program
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-sans text-body-lg text-muted-foreground max-w-2xl mx-auto"
          >
            Fine fragrance is not meant to be purchased blind. Our discovery program 
            transforms sampling into a curated journey patience reveals truth, 
            and commitment is rewarded.
          </motion.p>
        </div>
      </section>

      {/* Steps */}
      <section ref={sectionRef} className="px-6 pb-20">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8">
            {ritualSteps.map((step, i) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.2 + i * 0.1, duration: 0.6 }}
                className="text-center"
              >
                <span className="font-serif text-4xl text-gold block mb-4">{step.number}</span>
                <h3 className="font-serif text-lg text-parchment mb-2">{step.title}</h3>
                <p className="text-sm text-muted-foreground">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Sample Builder */}
      <section className="px-6 pb-32 bg-ink-light/50">
        <div className="max-w-6xl mx-auto py-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-serif text-3xl text-parchment mb-4">
              Build Your Discovery Set
            </h2>
            <p className="text-muted-foreground">
              Select 5 samples • ${selectedSamples.length > 0 ? 60 : 0} total
            </p>
          </motion.div>

          {/* Selection Counter */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="flex justify-center gap-2 mb-12"
          >
            {[1, 2, 3, 4, 5].map((num) => (
              <div
                key={num}
                className={`w-10 h-10 rounded-full border flex items-center justify-center text-sm transition-all duration-300 ${
                  selectedSamples.length >= num
                    ? "border-gold bg-gold/20 text-gold"
                    : "border-parchment/20 text-parchment/40"
                }`}
              >
                {num}
              </div>
            ))}
          </motion.div>

          {/* Sample Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {samples.map((sample, i) => {
              const isSelected = selectedSamples.includes(sample.id);
              const isDisabled = !isSelected && selectedSamples.length >= 5;
              
              return (
                <motion.button
                  key={sample.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  onClick={() => !isDisabled && toggleSample(sample.id)}
                  disabled={isDisabled}
                  className={`group relative rounded-sm overflow-hidden transition-all duration-300 ${
                    isDisabled ? "opacity-40 cursor-not-allowed" : ""
                  }`}
                >
                  <div className="aspect-square overflow-hidden">
                    <motion.img
                      src={sample.image}
                      alt={sample.name}
                      className="w-full h-full object-cover"
                      animate={{ scale: isSelected ? 1.1 : 1 }}
                      transition={{ duration: 0.5 }}
                    />
                    <div className={`absolute inset-0 transition-all duration-300 ${
                      isSelected 
                        ? "bg-gold/30" 
                        : "bg-ink/60 group-hover:bg-ink/40"
                    }`} />
                  </div>
                  
                  <div className="absolute inset-0 p-4 flex flex-col justify-end">
                    <span className="text-xs text-gold/80 uppercase mb-1">{sample.family}</span>
                    <h3 className="font-serif text-lg text-parchment">{sample.name}</h3>
                    <p className="text-xs text-parchment/60">{sample.house}</p>
                  </div>

                  {isSelected && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="absolute top-4 right-4 w-8 h-8 rounded-full bg-gold flex items-center justify-center"
                    >
                      <span className="text-ink text-sm">✓</span>
                    </motion.div>
                  )}
                </motion.button>
              );
            })}
          </div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <button
              disabled={selectedSamples.length < 5}
              onClick={handleCompleteSet}
              className={`btn-bloom ${selectedSamples.length < 5 ? "opacity-50 cursor-not-allowed" : ""}`}
            >
              {selectedSamples.length < 5 
                ? `Select ${5 - selectedSamples.length} more sample${5 - selectedSamples.length > 1 ? 's' : ''}`
                : `Complete Your Discovery Set — $${SAMPLE_SET_PRICE}`
              }
            </button>
            <p className="text-xs text-muted-foreground mt-4">
              Free shipping • Credit applies to full bottles • 14-day discovery period
            </p>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
    </>
  );
};

export default Ritual;
