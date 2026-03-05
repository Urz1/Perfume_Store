import { Navigation } from "@/components/layout/Navigation";
import { Footer } from "@/components/sections/Footer";
import { SEO } from "@/components/common/SEO";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Link } from "react-router-dom";
import { useCompass } from "@/contexts/CompassContext";
import { fragrances } from "@/data/fragrances";
import type { Fragrance } from "@/types";
import {
  Sofa,
  Sun,
  Moon,
  Flower2,
  CloudRain,
  Sunset,
  Flame,
  Package,
} from "lucide-react";

const moods = [
  { id: "cozy-evening", label: "Cozy Evening", description: "Warm blankets, candles, a hot drink in hand", icon: Sofa, families: ["Oriental", "Smoky"] },
  { id: "fresh-morning", label: "Fresh Morning", description: "Clean air, sunshine, that first cup of coffee", icon: Sun, families: ["Fresh", "Floral"] },
  { id: "night-out", label: "Night Out", description: "Dressed up, confident, ready to turn heads", icon: Moon, families: ["Oriental", "Woody"] },
  { id: "garden-walk", label: "Garden Walk", description: "Flowers, sunshine, a lazy afternoon", icon: Flower2, families: ["Floral", "Fresh"] },
  { id: "rainy-day", label: "Rainy Day", description: "Warm sweater, a good book, rain on the window", icon: CloudRain, families: ["Woody", "Fresh"] },
  { id: "beach-sunset", label: "Beach Sunset", description: "Salt air, warm skin, total relaxation", icon: Sunset, families: ["Fresh", "Floral"] },
  { id: "winter-fire", label: "By the Fire", description: "Smoky warmth, spiced drinks, good company", icon: Flame, families: ["Smoky", "Oriental"] },
  { id: "spice-market", label: "Spice Market", description: "Exotic spices, warm leather, something exciting", icon: Package, families: ["Oriental", "Woody"] },
];

const seasons = [
  { id: "spring", label: "Spring", description: "Light florals, fresh starts" },
  { id: "summer", label: "Summer", description: "Bright citrus, beach vibes" },
  { id: "autumn", label: "Autumn", description: "Warm spices, cozy woods" },
  { id: "winter", label: "Winter", description: "Rich amber, deep warmth" },
];

const intensities = [
  { id: "whisper", label: "Subtle", value: 1, description: "Just for me   close to the skin", maxSillage: 4 },
  { id: "intimate", label: "Soft", value: 2, description: "Only people close to me will notice", maxSillage: 6 },
  { id: "signature", label: "Noticeable", value: 3, description: "People around me can smell it", maxSillage: 8 },
  { id: "statement", label: "Bold", value: 4, description: "I want to fill the room", maxSillage: 10 },
];

function getRecommendations(selectedMoods: string[], selectedIntensity: string | null): Fragrance[] {
  const moodObjects = moods.filter((m) => selectedMoods.includes(m.id));
  const relevantFamilies = new Set(moodObjects.flatMap((m) => m.families));
  const intensityObj = intensities.find((i) => i.id === selectedIntensity);
  const maxSillage = intensityObj?.maxSillage ?? 10;

  const scored = fragrances.map((f) => {
    let score = 0;
    if (relevantFamilies.has(f.family)) score += 3;
    if (f.sillage <= maxSillage) score += 2;
    const sillageDiff = Math.abs(f.sillage - (maxSillage * 0.7));
    score -= sillageDiff * 0.2;
    return { fragrance: f, score };
  });

  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, 3).map((s) => s.fragrance);
}

const Compass = () => {
  const [step, setStep] = useState(1);
  const [selectedMoods, setSelectedMoods] = useState<string[]>([]);
  const [selectedSeason, setSelectedSeason] = useState<string | null>(null);
  const [selectedIntensity, setSelectedIntensity] = useState<string | null>(null);
  const { setMoods, setSeason, setIntensity } = useCompass();

  const toggleMood = (id: string) => {
    setSelectedMoods((prev) =>
      prev.includes(id)
        ? prev.filter((m) => m !== id)
        : prev.length < 2
          ? [...prev, id]
          : [prev[1], id]
    );
  };

  const canProceed = () => {
    if (step === 1) return selectedMoods.length > 0;
    if (step === 2) return selectedSeason !== null;
    if (step === 3) return selectedIntensity !== null;
    return false;
  };

  const nextStep = () => {
    if (!canProceed() || step >= 4) return;

    if (step === 1) setMoods(selectedMoods);
    if (step === 2) setSeason(selectedSeason);
    if (step === 3) setIntensity(selectedIntensity);

    setStep(step + 1);
  };

  const prevStep = () => {
    if (step > 1) setStep(step - 1);
  };

  const recommendations = step === 4 ? getRecommendations(selectedMoods, selectedIntensity) : [];

  return (
    <>
      <SEO
        title="Scent Quiz - Find Your Perfect Fragrance"
        description="Answer a few quick questions and we'll recommend the best fragrances for you."
      />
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
              Scent Quiz
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="font-serif text-display-lg text-foreground mb-6"
            >
              Find Your Perfect Scent
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="font-sans text-body-lg text-muted-foreground max-w-2xl mx-auto"
            >
              Answer a few quick questions and we'll 
              recommend the best fragrances for you.
            </motion.p>
          </div>
        </section>

        {/* Progress */}
        <section className="px-6 pb-8">
          <div className="max-w-2xl mx-auto">
            <div className="flex items-center gap-2">
              {[1, 2, 3, 4].map((s) => (
                <div key={s} className="flex-1">
                  <div
                    className={`h-1 rounded-full transition-all duration-500 ${
                      s <= step ? "bg-gold" : "bg-parchment/20"
                    }`}
                  />
                </div>
              ))}
            </div>
            <div className="flex justify-between mt-2">
              <span className="text-xs text-muted-foreground">Atmosphere</span>
              <span className="text-xs text-muted-foreground">Season</span>
              <span className="text-xs text-muted-foreground">Intensity</span>
              <span className="text-xs text-muted-foreground">Results</span>
            </div>
          </div>
        </section>

        {/* Steps */}
        <section className="px-6 pb-32">
          <div className="max-w-6xl mx-auto">
            <AnimatePresence mode="wait">
              {/* Step 1: Moods */}
              {step === 1 && (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  transition={{ duration: 0.4 }}
                >
                  <h2 className="font-serif text-2xl text-foreground text-center mb-4">
                    What mood are you going for?
                  </h2>
                  <p className="text-center text-muted-foreground mb-12">Pick up to two</p>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    {moods.map((mood) => {
                      const Icon = mood.icon;
                      return (
                      <button
                        key={mood.id}
                        onClick={() => toggleMood(mood.id)}
                        className={`group relative p-6 rounded-sm border transition-all duration-500 text-left ${
                          selectedMoods.includes(mood.id)
                            ? "border-gold bg-gold/10"
                            : "border-border hover:border-border bg-card/50"
                        }`}
                      >
                        <span className="mb-4 flex text-gold/80 group-hover:text-gold transition-colors">
                          <Icon className="w-8 h-8" />
                        </span>
                        <h4 className={`font-serif text-lg mb-2 transition-colors duration-300 ${
                          selectedMoods.includes(mood.id) ? "text-gold" : "text-foreground group-hover:text-gold"
                        }`}>
                          {mood.label}
                        </h4>
                        <p className="font-sans text-sm text-muted-foreground leading-relaxed">
                          {mood.description}
                        </p>
                        {selectedMoods.includes(mood.id) && (
                          <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            className="absolute top-4 right-4 w-2 h-2 rounded-full bg-gold"
                          />
                        )}
                      </button>
                    );
                    })}
                  </div>
                </motion.div>
              )}

              {/* Step 2: Season */}
              {step === 2 && (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  transition={{ duration: 0.4 }}
                >
                  <h2 className="font-serif text-2xl text-foreground text-center mb-4">
                    What season is this for?
                  </h2>
                  <p className="text-center text-muted-foreground mb-12">Pick one</p>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto">
                    {seasons.map((season) => (
                      <button
                        key={season.id}
                        onClick={() => setSelectedSeason(season.id)}
                        className={`p-8 rounded-sm border transition-all duration-500 ${
                          selectedSeason === season.id
                            ? "border-gold bg-gold/10"
                            : "border-border hover:border-border"
                        }`}
                      >
                        <h4 className={`font-serif text-xl mb-2 ${
                          selectedSeason === season.id ? "text-gold" : "text-foreground"
                        }`}>
                          {season.label}
                        </h4>
                        <p className="text-xs text-muted-foreground">
                          {season.description}
                        </p>
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* Step 3: Intensity */}
              {step === 3 && (
                <motion.div
                  key="step3"
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  transition={{ duration: 0.4 }}
                >
                  <h2 className="font-serif text-2xl text-foreground text-center mb-4">
                    How strong do you want it?
                  </h2>
                  <p className="text-center text-muted-foreground mb-12">Pick your vibe</p>

                  <div className="flex flex-col gap-4 max-w-lg mx-auto">
                    {intensities.map((intensity) => (
                      <button
                        key={intensity.id}
                        onClick={() => setSelectedIntensity(intensity.id)}
                        className={`p-6 rounded-sm border transition-all duration-500 flex items-center gap-6 ${
                          selectedIntensity === intensity.id
                            ? "border-gold bg-gold/10"
                            : "border-border hover:border-border"
                        }`}
                      >
                        <div className="flex gap-1">
                          {[1, 2, 3, 4].map((v) => (
                            <div
                              key={v}
                              className={`w-2 h-6 rounded-sm ${
                                v <= intensity.value ? "bg-gold" : "bg-parchment/20"
                              }`}
                            />
                          ))}
                        </div>
                        <div className="text-left">
                          <h4 className={`font-serif text-lg ${
                            selectedIntensity === intensity.id ? "text-gold" : "text-foreground"
                          }`}>
                            {intensity.label}
                          </h4>
                          <p className="text-sm text-muted-foreground">
                            {intensity.description}
                          </p>
                        </div>
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* Step 4: Results */}
              {step === 4 && (
                <motion.div
                  key="step4"
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  transition={{ duration: 0.4 }}
                  className="text-center"
                >
                  <div className="w-20 h-20 mx-auto mb-8 rounded-full border border-gold flex items-center justify-center">
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 2, repeat: 0, ease: "easeOut" }}
                      className="w-16 h-16 rounded-full"
                      style={{
                        background: "conic-gradient(from 0deg, transparent, hsl(42 50% 59% / 0.5), transparent)",
                      }}
                    />
                  </div>

                  <h2 className="font-serif text-2xl text-foreground mb-4">
                    Here Are Your Matches!
                  </h2>
                  <p className="text-muted-foreground mb-12 max-w-md mx-auto">
                    Based on your answers, here are the fragrances 
                    we think you'll love.
                  </p>

                  {/* Recommendation Cards */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto mb-12">
                    {recommendations.map((fragrance, i) => (
                      <motion.div
                        key={fragrance.id}
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 + i * 0.15, duration: 0.6 }}
                      >
                        <Link to={`/atelier/${fragrance.id}`} className="block group">
                          <div className="card-atmospheric rounded-sm overflow-hidden">
                            <div className="relative aspect-[3/4] overflow-hidden">
                              <img
                                src={fragrance.image}
                                alt={fragrance.name}
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />
                              <div className="absolute inset-0 p-6 flex flex-col justify-end">
                                <span className="text-xs px-2 py-1 border border-gold/30 text-gold/80 rounded-sm self-start mb-2">
                                  {fragrance.family}
                                </span>
                                <p className="text-caption text-gold/80 uppercase mb-1">{fragrance.house}</p>
                                <h3 className="font-serif text-xl text-foreground mb-1">{fragrance.name}</h3>
                                <p className="font-sans text-sm text-foreground/60">${fragrance.price}</p>
                              </div>
                            </div>
                          </div>
                        </Link>
                      </motion.div>
                    ))}
                  </div>

                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Link to="/atelier" className="btn-bloom">
                      View Full Collection
                    </Link>
                    <Link to="/ritual" className="btn-gold">
                      Build a Discovery Set
                    </Link>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Navigation */}
            {step < 4 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="flex justify-center gap-4 mt-16"
              >
                {step > 1 && (
                  <button onClick={prevStep} className="btn-gold">
                    ← Back
                  </button>
                )}
                <button
                  onClick={nextStep}
                  disabled={!canProceed()}
                  className={`btn-bloom ${!canProceed() ? "opacity-50 cursor-not-allowed" : ""}`}
                >
                  Continue →
                </button>
              </motion.div>
            )}
          </div>
        </section>

        <Footer />
      </main>
    </>
  );
};

export default Compass;
