import { Navigation } from "@/components/layout/Navigation";
import { Footer } from "@/components/sections/Footer";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import fragranceNoir from "@/assets/fragrance-noir.jpg";
import fragranceBlanc from "@/assets/fragrance-blanc.jpg";
import fragranceOud from "@/assets/fragrance-oud.jpg";

const perfumers = [
  {
    id: "sara-chen",
    name: "Sara Chen",
    title: "Head of Curation",
    house: "Oriental & Oud Specialist",
    origin: "10+ years in luxury fragrance",
    specialty: "Finding bold, rich scents that make a lasting impression",
    quote: "A great fragrance should make you feel something the moment you put it on.",
    image: fragranceNoir,
    fragrances: ["Noir Absolu", "Velvet Smoke"],
  },
  {
    id: "emma-laurent",
    name: "Emma Laurent",
    title: "Fragrance Consultant",
    house: "Floral & Fresh Specialist",
    origin: "8 years in niche perfumery",
    specialty: "Helping people find light, everyday scents they'll actually wear",
    quote: "The best perfume is the one you reach for without thinking.",
    image: fragranceBlanc,
    fragrances: ["Jasmine Soleil", "Citrus Garden"],
  },
  {
    id: "james-addo",
    name: "James Addo",
    title: "Fragrance Consultant",
    house: "Woody & Smoky Specialist",
    origin: "12 years in luxury retail",
    specialty: "Matching people with warm, complex scents for special occasions",
    quote: "Don't overthink it. If it makes you smile, it's the right one.",
    image: fragranceOud,
    fragrances: ["Tobacco & Leather", "Amber Nights"],
  },
];

const PerfumerCard = ({ 
  perfumer, 
  index 
}: { 
  perfumer: typeof perfumers[0]; 
  index: number;
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(cardRef, { once: true, margin: "-50px" });

  return (
    <motion.article
      ref={cardRef}
      initial={{ opacity: 0, y: 60 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.2, duration: 0.8 }}
      className="grid md:grid-cols-2 gap-12 items-center py-20 border-b border-border"
    >
      <div className={`${index % 2 === 1 ? "md:order-2" : ""}`}>
        <div className="aspect-[4/5] rounded-sm overflow-hidden">
          <img
            src={perfumer.image}
            alt={perfumer.name}
            className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
          />
        </div>
      </div>
      
      <div>
        <p className="text-caption text-gold uppercase tracking-widest mb-2">
          {perfumer.house}
        </p>
        <h2 className="font-serif text-display text-foreground mb-2">
          {perfumer.name}
        </h2>
        <p className="text-sm text-muted-foreground mb-6">
          {perfumer.title} • {perfumer.origin}
        </p>
        
        <blockquote className="font-serif text-xl text-foreground/80 italic mb-8 pl-6 border-l-2 border-gold/30">
          "{perfumer.quote}"
        </blockquote>
        
        <div className="mb-6">
          <p className="text-xs text-gold uppercase tracking-wider mb-2">Specialty</p>
          <p className="text-foreground">{perfumer.specialty}</p>
        </div>
        
        <div>
          <p className="text-xs text-gold uppercase tracking-wider mb-2">Compositions</p>
          <div className="flex flex-wrap gap-2">
            {perfumer.fragrances.map((fragrance) => (
              <span
                key={fragrance}
                className="px-3 py-1 text-sm border border-border text-foreground/80 rounded-sm"
              >
                {fragrance}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.article>
  );
};

const Perfumers = () => {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero */}
      <section className="pt-[120px] pb-12 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-caption text-gold uppercase tracking-widest mb-4"
          >
            Meet the Team
          </motion.p>
          
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-serif text-display-lg text-foreground mb-6"
          >
            Our Perfumers
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-sans text-body-lg text-muted-foreground max-w-2xl mx-auto"
          >
            Real people who love fragrance and are here to help 
            you find exactly what you're looking for.
          </motion.p>
        </div>
      </section>

      {/* Perfumer Profiles */}
      <section className="px-6 pb-20">
        <div className="max-w-6xl mx-auto">
          {perfumers.map((perfumer, i) => (
            <PerfumerCard key={perfumer.id} perfumer={perfumer} index={i} />
          ))}
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default Perfumers;
