import { Navigation } from "@/components/layout/Navigation";
import { Footer } from "@/components/sections/Footer";
import { SEO } from "@/components/common/SEO";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Link } from "react-router-dom";
import { useCompass } from "@/contexts/CompassContext";
import { fragrances } from "@/data/fragrances";
import type { Fragrance } from "@/types";

const moods = [
  { id: "buna-ceremony", label: "The Buna Ceremony", description: "Roasting coffee, smoldering frankincense, warm clay cups", icon: "☕", families: ["Smoky", "Oriental"] },
  { id: "meskel-bonfire", label: "Meskel Bonfire", description: "Blazing demera, eucalyptus smoke, the crowd's warmth at dusk", icon: "🔥", families: ["Smoky", "Woody"] },
  { id: "highland-rain", label: "Highland Rain", description: "Petrichor on red earth, eucalyptus groves, the Simien mist", icon: "🌧️", families: ["Fresh", "Woody"] },
  { id: "merkato-dusk", label: "Merkato at Dusk", description: "Berbere mountains, tanned leather, amber resin, warm bodies", icon: "🧂", families: ["Oriental", "Smoky"] },
  { id: "simien-dawn", label: "Simien Dawn", description: "Crisp mountain air, wild koseret, dew on giant lobelia", icon: "🏔️", families: ["Fresh", "Floral"] },
  { id: "harar-night", label: "Harar by Night", description: "Dark roasted coffee, church incense, ancient stone corridors", icon: "🌙", families: ["Oriental", "Woody"] },
  { id: "tej-house", label: "The Tej House", description: "Fermented honey wine, gesho bitterness, warm wooden benches", icon: "🍯", families: ["Floral", "Woody"] },
  { id: "lalibela-prayer", label: "Lalibela at Prayer", description: "Myrrh and frankincense, beeswax candles, centuries of devotion", icon: "🕯️", families: ["Smoky", "Oriental"] },
];

const seasons = [
  { id: "spring", label: "Tseday", description: "Adey Abeba blooms, fresh rains, renewal" },
  { id: "summer", label: "Bega", description: "Golden light, warm earth, harvest air" },
  { id: "autumn", label: "Meher", description: "Meskel fires, warm spices, bonfire smoke" },
  { id: "winter", label: "Kiremt", description: "Deep petrichor, lush green, misty highlands" },
];

const intensities = [
  { id: "whisper", label: "Whisper", value: 1, description: "Skin scent, for yourself", maxSillage: 4 },
  { id: "intimate", label: "Intimate", value: 2, description: "Close encounters only", maxSillage: 6 },
  { id: "signature", label: "Signature", value: 3, description: "Your personal aura", maxSillage: 8 },
  { id: "statement", label: "Statement", value: 4, description: "Enter the room before you do", maxSillage: 10 },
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
        title="Olfactory Compass - Discover Your Ethiopian Signature"
        description="From buna ceremonies to Meskel bonfires — answer a few questions about your scent memories and discover Ethiopian fragrances that resonate with your soul."
      />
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
              The Olfactory Compass
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="font-serif text-display-lg text-parchment mb-6"
            >
              Discover Your Signature
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="font-sans text-body-lg text-muted-foreground max-w-2xl mx-auto"
            >
              From the buna ceremony to the highland rain — answer a few questions 
              and we'll map your olfactory identity to Ethiopian fragrances that resonate with your soul.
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
                  <h2 className="font-serif text-2xl text-parchment text-center mb-4">
                    Which atmospheres speak to you?
                  </h2>
                  <p className="text-center text-muted-foreground mb-12">Select up to two</p>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    {moods.map((mood) => (
                      <button
                        key={mood.id}
                        onClick={() => toggleMood(mood.id)}
                        className={`group relative p-6 rounded-sm border transition-all duration-500 text-left ${
                          selectedMoods.includes(mood.id)
                            ? "border-gold bg-gold/10"
                            : "border-parchment/10 hover:border-parchment/30 bg-ink-light/50"
                        }`}
                      >
                        <span className="text-3xl mb-4 block">{mood.icon}</span>
                        <h4 className={`font-serif text-lg mb-2 transition-colors duration-300 ${
                          selectedMoods.includes(mood.id) ? "text-gold" : "text-parchment group-hover:text-gold"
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
                    ))}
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
                  <h2 className="font-serif text-2xl text-parchment text-center mb-4">
                    When will you wear this most?
                  </h2>
                  <p className="text-center text-muted-foreground mb-12">Choose your primary season</p>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto">
                    {seasons.map((season) => (
                      <button
                        key={season.id}
                        onClick={() => setSelectedSeason(season.id)}
                        className={`p-8 rounded-sm border transition-all duration-500 ${
                          selectedSeason === season.id
                            ? "border-gold bg-gold/10"
                            : "border-parchment/10 hover:border-parchment/30"
                        }`}
                      >
                        <h4 className={`font-serif text-xl mb-2 ${
                          selectedSeason === season.id ? "text-gold" : "text-parchment"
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
                  <h2 className="font-serif text-2xl text-parchment text-center mb-4">
                    How much presence do you want?
                  </h2>
                  <p className="text-center text-muted-foreground mb-12">Define your sillage preference</p>

                  <div className="flex flex-col gap-4 max-w-lg mx-auto">
                    {intensities.map((intensity) => (
                      <button
                        key={intensity.id}
                        onClick={() => setSelectedIntensity(intensity.id)}
                        className={`p-6 rounded-sm border transition-all duration-500 flex items-center gap-6 ${
                          selectedIntensity === intensity.id
                            ? "border-gold bg-gold/10"
                            : "border-parchment/10 hover:border-parchment/30"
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
                            selectedIntensity === intensity.id ? "text-gold" : "text-parchment"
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

                  <h2 className="font-serif text-2xl text-parchment mb-4">
                    Your Olfactory Map is Ready
                  </h2>
                  <p className="text-muted-foreground mb-12 max-w-md mx-auto">
                    Based on your Ethiopian scent memories, we've curated these 
                    fragrances that align with your unique olfactory identity.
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
                                <h3 className="font-serif text-xl text-parchment mb-1">{fragrance.name}</h3>
                                <p className="font-sans text-sm text-parchment/60">${fragrance.price}</p>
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
