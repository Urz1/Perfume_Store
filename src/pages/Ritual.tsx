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
import { Check, ArrowRight } from "lucide-react";

const ritualSteps = [
  { number: "01", title: "Pick 5 Samples", description: "Choose any 5 fragrances you're curious about. Mix it up!" },
  { number: "02", title: "We Ship Them Free", description: "Your sample set arrives beautifully packaged within 2-3 days." },
  { number: "03", title: "Wear & Compare", description: "Try each one for a full day. See how it works on your skin." },
  { number: "04", title: "Buy with Credit", description: "Found your favorite? Your sample cost goes toward the full bottle." },
];

const sampleOptions = fragrances.slice(0, 10);

const Ritual = () => {
  const [selectedSamples, setSelectedSamples] = useState<string[]>([]);
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-80px" });
  const { addToCart } = useCart();
  const { toast } = useToast();
  const navigate = useNavigate();

  const handleCompleteSet = () => {
    selectedSamples.forEach((sampleId) => {
      const fragrance = fragrances.find((f) => f.id === sampleId);
      if (fragrance) addToCart(fragrance, "sample");
    });
    toast({ title: "Discovery Set Added", description: `${selectedSamples.length} samples added to your cart.` });
    navigate("/cart");
  };

  const toggleSample = (id: string) => {
    setSelectedSamples((prev) =>
      prev.includes(id) ? prev.filter((s) => s !== id) : prev.length < 5 ? [...prev, id] : prev
    );
  };

  return (
    <>
      <SEO
        title="Sample Sets — Try Before You Buy"
        description="Not sure which fragrance is right? Try our sample discovery sets. Pick 5, wear them, and your sample cost goes toward the full bottle."
      />
      <main className="min-h-screen bg-background">
        <Navigation />

        {/* Hero */}
        <section className="pt-[120px] pb-12 px-6">
          <div className="max-w-4xl mx-auto text-center">
            <motion.p initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} className="text-xs font-medium text-gold uppercase tracking-widest mb-3">
              Try Before You Buy
            </motion.p>
            <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="font-serif text-display-lg text-foreground mb-4">
              Sample Discovery Sets
            </motion.h1>
            <motion.p initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="text-muted-foreground max-w-xl mx-auto">
              Not sure which fragrance is right for you? Pick 5 samples, wear them for a couple of weeks, and your sample cost goes toward the full bottle.
            </motion.p>
          </div>
        </section>

        {/* Steps */}
        <section ref={sectionRef} className="px-6 pb-16">
          <div className="max-w-5xl mx-auto">
            <div className="grid md:grid-cols-4 gap-6">
              {ritualSteps.map((step, i) => (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.15 + i * 0.08, duration: 0.5 }}
                  className="text-center p-5 rounded-xl bg-card border border-border"
                >
                  <span className="font-serif text-3xl text-gold block mb-3">{step.number}</span>
                  <h3 className="font-serif text-base text-foreground mb-1.5">{step.title}</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">{step.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Sample Builder */}
        <section className="px-6 pb-20">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-8">
              <h2 className="font-serif text-heading text-foreground mb-3">Build Your Discovery Set</h2>
              <p className="text-muted-foreground">Select 5 samples · ${SAMPLE_SET_PRICE} total · Free shipping</p>
            </div>

            {/* Selection Counter */}
            <div className="flex justify-center gap-2 mb-10">
              {[1, 2, 3, 4, 5].map((num) => (
                <div
                  key={num}
                  className={`w-9 h-9 rounded-full border flex items-center justify-center text-sm transition-all duration-300 ${
                    selectedSamples.length >= num ? "border-gold bg-gold/15 text-gold font-medium" : "border-border text-muted-foreground"
                  }`}
                >
                  {selectedSamples.length >= num ? <Check className="w-4 h-4" /> : num}
                </div>
              ))}
            </div>

            {/* Sample Grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
              {sampleOptions.map((sample, i) => {
                const isSelected = selectedSamples.includes(sample.id);
                const isDisabled = !isSelected && selectedSamples.length >= 5;

                return (
                  <motion.button
                    key={sample.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.04 }}
                    onClick={() => !isDisabled && toggleSample(sample.id)}
                    disabled={isDisabled}
                    className={`group relative rounded-xl overflow-hidden transition-all duration-300 border ${
                      isSelected ? "border-gold ring-2 ring-gold/30" : isDisabled ? "border-border opacity-40" : "border-border hover:border-gold/40"
                    }`}
                  >
                    <div className="aspect-square overflow-hidden">
                      <img src={sample.image} alt={sample.name} className={`w-full h-full object-cover transition-transform duration-500 ${isSelected ? "scale-110" : "group-hover:scale-105"}`} />
                      <div className={`absolute inset-0 transition-all duration-300 ${isSelected ? "bg-gold/20" : "bg-black/40 group-hover:bg-black/30"}`} />
                    </div>
                    <div className="absolute inset-x-0 bottom-0 p-3 text-left">
                      <p className="text-[10px] text-white/70 uppercase tracking-wider">{sample.family}</p>
                      <p className="text-sm font-serif text-white">{sample.name}</p>
                    </div>
                    {isSelected && (
                      <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="absolute top-3 right-3 w-7 h-7 rounded-full bg-gold flex items-center justify-center">
                        <Check className="w-4 h-4 text-white" />
                      </motion.div>
                    )}
                  </motion.button>
                );
              })}
            </div>

            {/* CTA */}
            <div className="text-center mt-10">
              <button
                disabled={selectedSamples.length < 5}
                onClick={handleCompleteSet}
                className={`btn-gold inline-flex items-center gap-2 ${selectedSamples.length < 5 ? "opacity-50 cursor-not-allowed" : ""}`}
              >
                {selectedSamples.length < 5
                  ? `Select ${5 - selectedSamples.length} more sample${5 - selectedSamples.length > 1 ? "s" : ""}`
                  : `Complete Your Discovery Set — $${SAMPLE_SET_PRICE}`}
                {selectedSamples.length >= 5 && <ArrowRight className="w-4 h-4" />}
              </button>
              <p className="text-xs text-muted-foreground mt-3">Credit applies to full bottles · 14-day discovery period</p>
            </div>
          </div>
        </section>

        <Footer />
      </main>
    </>
  );
};

export default Ritual;
