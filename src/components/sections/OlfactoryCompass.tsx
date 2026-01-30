import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Link } from "react-router-dom";

const moods = [
  { id: "midnight-library", label: "Midnight Library", description: "Leather-bound pages, aged wood, a whisper of tobacco" },
  { id: "rain-pavement", label: "Rain on Hot Pavement", description: "Petrichor, warm stone, the electricity before a storm" },
  { id: "skin-swimming", label: "Skin After Swimming", description: "Salt, sun-warmed flesh, clean musk" },
  { id: "garden-dusk", label: "Garden at Dusk", description: "Night-blooming jasmine, damp earth, green stems" },
  { id: "silk-sheets", label: "Silk Sheets", description: "Warm amber, vanilla, intimate woods" },
  { id: "winter-fire", label: "Winter by the Fire", description: "Smoky warmth, spiced wine, wool and resin" },
];

const MoodOrb = ({ 
  mood, 
  isSelected, 
  onClick, 
  delay 
}: { 
  mood: typeof moods[0]; 
  isSelected: boolean; 
  onClick: () => void;
  delay: number;
}) => {
  return (
    <motion.button
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      onClick={onClick}
      className={`group relative p-6 rounded-sm border transition-all duration-700 text-left ${
        isSelected
          ? "border-gold bg-gold/10"
          : "border-parchment/10 hover:border-parchment/30 bg-ink-light/50"
      }`}
    >
      {/* Glow Effect */}
      <div
        className={`absolute inset-0 rounded-sm transition-opacity duration-700 ${
          isSelected ? "opacity-100" : "opacity-0"
        }`}
        style={{ boxShadow: "inset 0 0 30px hsl(42 50% 59% / 0.15)" }}
      />
      
      <h4 className={`font-serif text-lg mb-2 transition-colors duration-500 ${
        isSelected ? "text-gold" : "text-parchment group-hover:text-gold"
      }`}>
        {mood.label}
      </h4>
      <p className="font-sans text-sm text-muted-foreground leading-relaxed">
        {mood.description}
      </p>

      {/* Selection Indicator */}
      <motion.div
        initial={false}
        animate={{ scale: isSelected ? 1 : 0 }}
        className="absolute top-4 right-4 w-2 h-2 rounded-full bg-gold"
      />
    </motion.button>
  );
};

export const OlfactoryCompass = () => {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [selectedMoods, setSelectedMoods] = useState<string[]>([]);

  const toggleMood = (id: string) => {
    setSelectedMoods((prev) =>
      prev.includes(id) 
        ? prev.filter((m) => m !== id) 
        : prev.length < 2 
          ? [...prev, id] 
          : [prev[1], id]
    );
  };

  return (
    <section ref={ref} id="compass" className="relative py-32 px-6 bg-ink overflow-hidden">
      {/* Background Texture */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,_hsl(42_50%_59%_/_0.03)_0%,_transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,_hsl(350_60%_25%_/_0.05)_0%,_transparent_50%)]" />
      </div>

      <div className="relative max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-20">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-caption text-gold uppercase tracking-widest mb-4"
          >
            The Olfactory Compass
          </motion.p>
          
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-serif text-display text-parchment mb-6"
          >
            Begin with a Feeling
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-sans text-body-lg text-muted-foreground max-w-2xl mx-auto"
          >
            Select the atmospheres that speak to you. We'll map your olfactory preferences 
            and reveal the fragrances waiting to become your signature.
          </motion.p>
        </div>

        {/* Mood Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-16">
          {moods.map((mood, i) => (
            <MoodOrb
              key={mood.id}
              mood={mood}
              isSelected={selectedMoods.includes(mood.id)}
              onClick={() => toggleMood(mood.id)}
              delay={0.3 + i * 0.1}
            />
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="text-center"
        >
          <p className="text-sm text-muted-foreground mb-6">
            {selectedMoods.length === 0 
              ? "Select up to two atmospheres to begin" 
              : selectedMoods.length === 1
                ? "Select one more, or continue with your choice"
                : "Perfect. Let's discover your olfactory map."}
          </p>
          <Link
            to="/compass"
            className={`btn-bloom ${selectedMoods.length === 0 ? "opacity-50 cursor-not-allowed pointer-events-none" : ""}`}
          >
            Map My Preferences
          </Link>
        </motion.div>
      </div>
    </section>
  );
};
