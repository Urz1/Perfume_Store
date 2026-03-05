import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Star, ArrowRight } from "lucide-react";
import { getBestsellers } from "@/data/fragrances";

const SplashDot = ({ angle, dist, delay, size }: { angle: number; dist: number; delay: number; size: number }) => {
  const rad = (angle * Math.PI) / 180;
  return (
    <motion.div
      className="absolute rounded-full bg-gold"
      style={{ width: size, height: size, top: "50%", left: "50%", marginTop: -size / 2, marginLeft: -size / 2 }}
      initial={{ opacity: 0, x: 0, y: 0 }}
      animate={{
        opacity: [0, 0.7, 0],
        x: [0, Math.cos(rad) * dist * 0.7, Math.cos(rad) * dist],
        y: [0, Math.sin(rad) * dist * 0.5 - 10, Math.sin(rad) * dist + 15],
      }}
      transition={{ delay, duration: 1, ease: "easeOut" }}
    />
  );
};

const Ripple = ({ delay, size }: { delay: number; size: number }) => (
  <motion.div
    className="absolute rounded-full border border-gold/20"
    style={{ top: "50%", left: "50%", marginTop: -size / 2, marginLeft: -size / 2, width: size, height: size }}
    initial={{ scale: 0, opacity: 0.4 }}
    animate={{ scale: 1, opacity: 0 }}
    transition={{ delay, duration: 1.6, ease: "easeOut" }}
  />
);

const PerfumeBottle = () => (
  <svg viewBox="0 0 200 340" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
    {/* Cap */}
    <rect x="78" y="12" width="44" height="28" rx="4" fill="hsl(38 50% 45%)" />
    <rect x="82" y="16" width="36" height="20" rx="2" fill="hsl(38 55% 55%)" />
    <rect x="86" y="20" width="28" height="12" rx="1" fill="hsl(38 60% 65%)" opacity="0.6" />

    {/* Neck */}
    <rect x="88" y="40" width="24" height="30" rx="2" fill="hsl(38 50% 45%)" />
    <rect x="92" y="44" width="16" height="22" rx="1" fill="hsl(38 55% 55%)" opacity="0.4" />

    {/* Shoulder flare */}
    <path d="M88 70 L60 100 L60 105 L140 105 L140 100 L112 70 Z" fill="hsl(38 50% 45%)" />
    <path d="M92 74 L66 100 L66 103 L134 103 L134 100 L108 74 Z" fill="hsl(38 55% 55%)" opacity="0.3" />

    {/* Body */}
    <rect x="55" y="100" width="90" height="190" rx="8" fill="hsl(38 50% 45%)" />

    {/* Glass effect — lighter inner face */}
    <rect x="62" y="108" width="76" height="174" rx="5" fill="hsl(38 55% 55%)" opacity="0.35" />

    {/* Liquid fill */}
    <rect x="62" y="160" width="76" height="122" rx="5" fill="hsl(38 60% 50%)" opacity="0.5" />

    {/* Highlight streak (glass reflection) */}
    <rect x="72" y="115" width="8" height="160" rx="4" fill="white" opacity="0.12" />
    <rect x="84" y="120" width="3" height="140" rx="1.5" fill="white" opacity="0.07" />

    {/* Label area */}
    <rect x="72" y="195" width="56" height="60" rx="3" fill="white" opacity="0.1" />
    <rect x="80" y="210" width="40" height="2" rx="1" fill="white" opacity="0.15" />
    <rect x="85" y="218" width="30" height="2" rx="1" fill="white" opacity="0.1" />
    <rect x="88" y="226" width="24" height="2" rx="1" fill="white" opacity="0.08" />

    {/* Bottom edge */}
    <rect x="55" y="285" width="90" height="8" rx="4" fill="hsl(38 45% 38%)" />

    {/* Base plate */}
    <rect x="50" y="290" width="100" height="12" rx="3" fill="hsl(38 40% 35%)" />
    <rect x="54" y="292" width="92" height="8" rx="2" fill="hsl(38 45% 40%)" opacity="0.5" />

    {/* Spray nozzle */}
    <circle cx="100" cy="44" r="3" fill="hsl(38 45% 40%)" />
    <rect x="98" y="36" width="4" height="8" rx="2" fill="hsl(38 50% 48%)" />
  </svg>
);

const featured = getBestsellers().slice(0, 3);

export const HeroSection = () => {
  const dropDelay = 0.5;
  const impactTime = dropDelay + 0.65;

  return (
    <section className="relative overflow-hidden pt-[100px]">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-muted" />
        <div className="absolute top-1/4 right-1/3 w-[600px] h-[600px] rounded-full bg-gold/[0.04] blur-[120px]" />
        <div className="absolute bottom-1/3 left-1/4 w-[400px] h-[400px] rounded-full bg-gold/[0.03] blur-[100px]" />
      </div>

      <div className="relative w-full max-w-7xl mx-auto px-6">
        {/* Top area: Headline + Bottle side by side */}
        <div className="grid lg:grid-cols-2 gap-8 items-center min-h-[calc(70vh-100px)] py-12">
          {/* Left: Text */}
          <div>
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: impactTime + 0.2, duration: 0.5 }}
              className="text-sm font-medium text-gold uppercase tracking-widest mb-4"
            >
              Luxury Fragrances, Curated for You
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: impactTime + 0.3, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="font-serif text-display-lg md:text-display-xl leading-[1.1] mb-5"
            >
              Find Your<br />
              <span className="text-gradient-gold italic">Signature Scent</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: impactTime + 0.5, duration: 0.5 }}
              className="text-body-lg text-muted-foreground max-w-lg mb-8"
            >
              We hand-pick the world's finest fragrances so you don't have to.
              Try samples, find what you love, and make it yours.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: impactTime + 0.6, duration: 0.5 }}
              className="flex flex-col sm:flex-row gap-3"
            >
              <Link to="/atelier" className="btn-gold inline-flex items-center gap-2">
                Shop All Fragrances <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/compass" className="btn-bloom">
                Take the Scent Quiz
              </Link>
            </motion.div>
          </div>

          {/* Right: Perfume bottle with drop animation */}
          <div className="hidden lg:flex items-center justify-center">
            <div className="relative flex items-center justify-center" style={{ width: 480, height: 520 }}>

              {/* Soft glow behind bottle */}
              <motion.div
                className="absolute rounded-full"
                style={{
                  width: 300, height: 300,
                  top: "50%", left: "50%",
                  marginTop: -150, marginLeft: -150,
                  background: "radial-gradient(circle, hsl(38 60% 55% / 0.1), transparent 70%)",
                }}
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 0.6, 1, 0.6], scale: [0.9, 1, 1.05, 1] }}
                transition={{ delay: impactTime + 1, duration: 5, repeat: Infinity, ease: "easeInOut" }}
              />

              {/* THE DROP — falls toward the bottle opening */}
              <motion.div
                className="absolute z-20"
                style={{ top: -40, left: "50%", marginLeft: -14 }}
                initial={{ y: -80, opacity: 0 }}
                animate={{
                  y: [null, -40, 120],
                  opacity: [0, 1, 0],
                  scaleY: [1, 1.3, 0.4],
                  scaleX: [1, 0.8, 1.5],
                }}
                transition={{ delay: dropDelay, duration: 0.65, times: [0, 0.35, 1], ease: [0.55, 0, 1, 0.45] }}
              >
                <svg width="28" height="42" viewBox="0 0 24 36" fill="none">
                  <path d="M12 0C12 0 0 16 0 23C0 29.6 5.4 36 12 36C18.6 36 24 29.6 24 23C24 16 12 0 12 0Z" fill="hsl(38 60% 50%)" />
                  <path d="M8 22C8 19 12 12 12 12C12 12 7 20 7 23C7 26 9 28 11 28C9.5 27 8 25 8 22Z" fill="hsl(38 60% 65%)" opacity="0.5" />
                </svg>
              </motion.div>

              {/* Impact flash at bottle top */}
              <motion.div
                className="absolute rounded-full z-10"
                style={{
                  width: 60, height: 60,
                  top: "15%", left: "50%",
                  marginTop: -30, marginLeft: -30,
                  background: "radial-gradient(circle, hsl(38 65% 55% / 0.8), transparent 70%)",
                }}
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: [0, 2.5, 4], opacity: [0, 0.7, 0] }}
                transition={{ delay: impactTime, duration: 0.5, ease: "easeOut" }}
              />

              {/* Ripples from bottle top */}
              <Ripple delay={impactTime} size={100} />
              <Ripple delay={impactTime + 0.12} size={200} />
              <Ripple delay={impactTime + 0.24} size={320} />
              <Ripple delay={impactTime + 0.36} size={440} />

              {/* Splash dots */}
              {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => (
                <SplashDot key={angle} angle={angle} dist={130 + (i % 3) * 25} delay={impactTime + i * 0.025} size={4 + (i % 2)} />
              ))}

              {/* The perfume bottle — fades in after impact */}
              <motion.div
                className="relative z-10"
                style={{ width: 200, height: 340 }}
                initial={{ opacity: 0, scale: 0.85, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ delay: impactTime + 0.1, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              >
                <motion.div
                  animate={{ y: [0, -6, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                >
                  <PerfumeBottle />
                </motion.div>
              </motion.div>

              {/* Subtle rotating ring around bottle */}
              <motion.div
                className="absolute rounded-full border border-dashed border-gold/10"
                style={{ inset: 10 }}
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1, rotate: 360 }}
                transition={{
                  scale: { delay: impactTime + 0.5, duration: 1.2, ease: [0.16, 1, 0.3, 1] },
                  opacity: { delay: impactTime + 0.5, duration: 0.6 },
                  rotate: { delay: impactTime + 1.5, duration: 60, repeat: Infinity, ease: "linear" },
                }}
              />

              {/* Small floating particles */}
              {[
                { x: -120, y: -80, s: 5, d: 0 },
                { x: 140, y: -60, s: 4, d: 0.3 },
                { x: -100, y: 100, s: 3, d: 0.6 },
                { x: 130, y: 120, s: 4, d: 0.9 },
                { x: -60, y: -140, s: 3, d: 1.2 },
                { x: 80, y: 160, s: 3, d: 1.5 },
              ].map((p, i) => (
                <motion.div
                  key={i}
                  className="absolute rounded-full bg-gold/25"
                  style={{ width: p.s, height: p.s, top: "50%", left: "50%", marginTop: p.y, marginLeft: p.x }}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: [0, 0.6, 0], y: [0, -15, 0] }}
                  transition={{ delay: impactTime + 1.5 + p.d, duration: 3, repeat: Infinity, ease: "easeInOut" }}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Bestsellers strip below */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: impactTime + 0.9, duration: 0.6 }}
          className="pb-16"
        >
          <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-4">Bestsellers</p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {featured.map((f) => (
              <Link
                key={f.id}
                to={`/atelier/${f.id}`}
                className="group flex flex-col bg-card border border-border rounded-lg overflow-hidden hover:shadow-lg hover:border-gold/30 transition-all duration-300"
              >
                <div className="relative aspect-square overflow-hidden">
                  <img
                    src={f.image}
                    alt={f.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {f.isBestseller && (
                    <span className="absolute top-2 left-2 text-[10px] font-semibold uppercase tracking-wider bg-gold text-white px-2 py-0.5 rounded">
                      Bestseller
                    </span>
                  )}
                </div>
                <div className="p-3">
                  <p className="text-[11px] text-muted-foreground uppercase tracking-wider">{f.house}</p>
                  <p className="text-sm font-serif font-medium text-foreground mt-0.5 group-hover:text-gold transition-colors">{f.name}</p>
                  <div className="flex items-center justify-between mt-2">
                    <span className="text-sm font-medium text-foreground">${f.price}</span>
                    <div className="flex items-center gap-0.5">
                      <Star className="w-3 h-3 fill-gold text-gold" />
                      <span className="text-xs text-muted-foreground">{f.rating}</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
