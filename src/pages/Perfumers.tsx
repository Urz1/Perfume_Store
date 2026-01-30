import { Navigation } from "@/components/layout/Navigation";
import { Footer } from "@/components/sections/Footer";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import heroImage from "@/assets/hero-atmosphere.jpg";

const perfumers = [
  {
    id: "marie-laurent",
    name: "Marie Laurent",
    title: "Master Perfumer",
    house: "House of Shadows",
    origin: "Grasse, France",
    specialty: "Oriental & Oud compositions",
    quote: "A fragrance should haunt you gently, like a half-remembered dream.",
    image: heroImage,
    fragrances: ["Noir Absolu", "Velvet Smoke"],
  },
  {
    id: "alessandro-rossi",
    name: "Alessandro Rossi",
    title: "Senior Perfumer",
    house: "Jardin Perdu",
    origin: "Florence, Italy",
    specialty: "Floral & Fresh compositions",
    quote: "The best florals capture not the flower, but the feeling of standing in the garden.",
    image: heroImage,
    fragrances: ["Jasmine Soleil", "Citrus Ceremony"],
  },
  {
    id: "james-chen",
    name: "James Chen",
    title: "Master Perfumer",
    house: "Maison Fumée",
    origin: "Shanghai, China",
    specialty: "Woody & Smoky compositions",
    quote: "Smoke is memory made visible. I try to capture where it goes when it disappears.",
    image: heroImage,
    fragrances: ["Tobacco Ritual", "Amber Reverie"],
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
      className="grid md:grid-cols-2 gap-12 items-center py-20 border-b border-parchment/10"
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
        <h2 className="font-serif text-display text-parchment mb-2">
          {perfumer.name}
        </h2>
        <p className="text-sm text-muted-foreground mb-6">
          {perfumer.title} • {perfumer.origin}
        </p>
        
        <blockquote className="font-serif text-xl text-parchment/80 italic mb-8 pl-6 border-l-2 border-gold/30">
          "{perfumer.quote}"
        </blockquote>
        
        <div className="mb-6">
          <p className="text-xs text-gold uppercase tracking-wider mb-2">Specialty</p>
          <p className="text-parchment">{perfumer.specialty}</p>
        </div>
        
        <div>
          <p className="text-xs text-gold uppercase tracking-wider mb-2">Compositions</p>
          <div className="flex flex-wrap gap-2">
            {perfumer.fragrances.map((fragrance) => (
              <span
                key={fragrance}
                className="px-3 py-1 text-sm border border-parchment/20 text-parchment/80 rounded-sm"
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
    <main className="min-h-screen bg-ink">
      <div className="vignette" />
      <Navigation />
      
      {/* Hero */}
      <section className="pt-40 pb-12 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-caption text-gold uppercase tracking-widest mb-4"
          >
            The Artisans
          </motion.p>
          
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-serif text-display-lg text-parchment mb-6"
          >
            Our Perfumers
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-sans text-body-lg text-muted-foreground max-w-2xl mx-auto"
          >
            The invisible architects of memory. Each master brings decades of expertise, 
            a personal philosophy, and an unwavering commitment to the art.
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
