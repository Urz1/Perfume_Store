import { Navigation } from "@/components/layout/Navigation";
import { Footer } from "@/components/sections/Footer";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Link } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";

const giftOptions = [
  {
    title: "The Consultation Gift",
    price: 125,
    description: "Send a digital scent consultation link. They answer questions, you pay for the recommendation they receive.",
    features: ["Personalized questionnaire", "Expert curation", "Wax-sealed presentation"],
    highlight: true,
  },
  {
    title: "Sample Set Gift",
    price: 60,
    description: "A curated selection of 5 samples, chosen by you or by our perfumers based on your description of the recipient.",
    features: ["5 × 2ml samples", "Beautiful presentation box", "Personal message card"],
    highlight: false,
  },
  {
    title: "Full Bottle Gift",
    price: "245+",
    description: "The ultimate gesture. Select any fragrance from our collection, presented in our signature gift packaging.",
    features: ["Any full bottle", "Luxury gift wrap", "Handwritten card option"],
    highlight: false,
  },
];

const Gift = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });
  const { toast } = useToast();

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
            Gifts
          </motion.p>
          
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-serif text-display-lg text-foreground mb-6"
          >
            Gift a Fragrance
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-sans text-body-lg text-muted-foreground max-w-2xl mx-auto"
          >
            Not sure what they'd like? We make it easy. Choose a gift option below 
            and we'll take care of the rest   beautifully presented and personal.
          </motion.p>
        </div>
      </section>

      {/* Gift Options */}
      <section ref={sectionRef} className="px-6 pb-32">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            {giftOptions.map((option, i) => (
              <motion.div
                key={option.title}
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.15, duration: 0.6 }}
                className={`p-8 rounded-sm border ${
                  option.highlight 
                    ? "border-gold bg-gold/5" 
                    : "border-border"
                }`}
              >
                {option.highlight && (
                  <span className="text-xs text-gold uppercase tracking-wider mb-4 block">
                    Most Personal
                  </span>
                )}
                <h3 className="font-serif text-xl text-foreground mb-2">{option.title}</h3>
                <p className="font-serif text-2xl text-gold mb-4">
                  {typeof option.price === 'number' ? `$${option.price}` : `$${option.price}`}
                </p>
                <p className="text-sm text-muted-foreground mb-6">{option.description}</p>
                
                <ul className="space-y-2 mb-8">
                  {option.features.map((feature) => (
                    <li key={feature} className="text-sm text-foreground/80 flex items-center gap-2">
                      <span className="text-gold">✓</span> {feature}
                    </li>
                  ))}
                </ul>
                
                <button
                  onClick={() => toast({ title: "Gift Service Coming Soon", description: `${option.title} will be available shortly. Contact us for immediate gifting assistance.` })}
                  className={option.highlight ? "btn-bloom w-full" : "btn-gold w-full"}
                >
                  Select
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Personal Message */}
      <section className="px-6 pb-32 bg-card/50">
        <div className="max-w-4xl mx-auto py-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="font-serif text-2xl text-foreground mb-4">
              The Personal Touch
            </h2>
            <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
              Every gift includes the option of a wax-sealed card with a personal message. 
              For an additional fee, we offer handwritten calligraphy   your words 
              beautifully written by our in-house calligrapher.
            </p>
            <Link to="/contact" className="btn-gold">
              Inquire About Custom Options
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default Gift;
