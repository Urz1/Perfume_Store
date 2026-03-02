import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Star, ArrowRight } from "lucide-react";
import { getBestsellers } from "@/data/fragrances";
import { LogoMark } from "@/components/common/Logo";

const SplashDot = ({ angle, dist, delay, size }: { angle: number; dist: number; delay: number; size: number }) => {
  const rad = (angle * Math.PI) / 180;
  return (
    <motion.div
      className="absolute rounded-full bg-gold"
      style={{ width: size, height: size, top: "50%", left: "50%", marginTop: -size / 2, marginLeft: -size / 2 }}
      initial={{ opacity: 0, x: 0, y: 0, scale: 1 }}
      animate={{
        opacity: [0, 0.7, 0],
        x: [0, Math.cos(rad) * dist * 0.7, Math.cos(rad) * dist],
        y: [0, Math.sin(rad) * dist * 0.5 - 15, Math.sin(rad) * dist + 20],
        scale: [0.5, 1, 0],
      }}
      transition={{ delay, duration: 1, ease: "easeOut" }}
    />
  );
};

const Ripple = ({ delay, size }: { delay: number; size: number }) => (
  <motion.div
    className="absolute rounded-full border border-gold/25"
    style={{ top: "50%", left: "50%", marginTop: -size / 2, marginLeft: -size / 2, width: size, height: size }}
    initial={{ scale: 0, opacity: 0.5 }}
    animate={{ scale: 1, opacity: 0 }}
    transition={{ delay, duration: 1.6, ease: "easeOut" }}
  />
);

const featured = getBestsellers().slice(0, 3);

export const HeroSection = () => {
  const dropDelay = 0.4;
  const impactTime = dropDelay + 0.6;

  return (
    <section className="relative overflow-hidden pt-[100px]">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-muted" />
        <div className="absolute top-1/4 right-1/3 w-[600px] h-[600px] rounded-full bg-gold/[0.04] blur-[120px]" />
        <div className="absolute bottom-1/3 left-1/4 w-[400px] h-[400px] rounded-full bg-gold/[0.03] blur-[100px]" />
      </div>

      <div className="relative w-full max-w-7xl mx-auto px-6">
        {/* Top area: Headline + Animation side by side */}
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

          {/* Right: Drop Animation — large and centered */}
          <div className="hidden lg:flex items-center justify-center">
            <div className="relative" style={{ width: 520, height: 520 }}>

              {/* THE DROP — bigger and more visible */}
              <motion.div
                className="absolute z-10"
                style={{ top: 0, left: "50%", marginLeft: -16 }}
                initial={{ y: -140, opacity: 0 }}
                animate={{
                  y: [null, -80, 260],
                  opacity: [0, 1, 1],
                  scaleY: [1, 1.4, 0.3],
                  scaleX: [1, 0.75, 1.8],
                }}
                transition={{ delay: dropDelay, duration: 0.6, times: [0, 0.3, 1], ease: [0.55, 0, 1, 0.45] }}
              >
                <svg width="32" height="48" viewBox="0 0 24 36" fill="none">
                  <path d="M12 0C12 0 0 16 0 23C0 29.6 5.4 36 12 36C18.6 36 24 29.6 24 23C24 16 12 0 12 0Z" fill="hsl(38 60% 50%)" />
                  <path d="M8 22C8 19 12 12 12 12C12 12 7 20 7 23C7 26 9 28 11 28C9.5 27 8 25 8 22Z" fill="hsl(38 60% 62%)" opacity="0.6" />
                </svg>
              </motion.div>

              {/* IMPACT FLASH */}
              <motion.div
                className="absolute rounded-full"
                style={{ width: 80, height: 80, top: "50%", left: "50%", marginTop: -40, marginLeft: -40, background: "radial-gradient(circle, hsl(38 65% 55% / 0.8), transparent 70%)" }}
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: [0, 3, 5], opacity: [0, 0.8, 0] }}
                transition={{ delay: impactTime, duration: 0.6, ease: "easeOut" }}
              />

              {/* RIPPLES — scaled up */}
              <Ripple delay={impactTime} size={120} />
              <Ripple delay={impactTime + 0.12} size={220} />
              <Ripple delay={impactTime + 0.24} size={340} />
              <Ripple delay={impactTime + 0.36} size={460} />
              <Ripple delay={impactTime + 0.48} size={520} />

              {/* SPLASH DOTS — farther reach */}
              {[0, 40, 80, 120, 160, 200, 240, 280, 320].map((angle, i) => (
                <SplashDot key={angle} angle={angle} dist={150 + (i % 3) * 30} delay={impactTime + i * 0.025} size={4 + (i % 3)} />
              ))}

              {/* LOGO — bigger, clearly visible */}
              <motion.div
                className="absolute flex items-center justify-center"
                style={{ inset: 0 }}
                initial={{ opacity: 0, scale: 0.2 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: impactTime + 0.15, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              >
                <motion.div
                  animate={{ scale: [1, 1.04, 1] }}
                  transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                >
                  <LogoMark size={240} className="text-gold/50" />
                </motion.div>
              </motion.div>

              {/* ORBITAL RINGS — bigger */}
              <motion.div
                className="absolute rounded-full border border-dashed border-gold/15"
                style={{ inset: 0 }}
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1, rotate: 360 }}
                transition={{
                  scale: { delay: impactTime + 0.3, duration: 1.2, ease: [0.16, 1, 0.3, 1] },
                  opacity: { delay: impactTime + 0.3, duration: 0.6 },
                  rotate: { delay: impactTime + 1.5, duration: 60, repeat: Infinity, ease: "linear" },
                }}
              />
              <motion.div
                className="absolute rounded-full border border-gold/12"
                style={{ inset: 50 }}
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1, rotate: -360 }}
                transition={{
                  scale: { delay: impactTime + 0.25, duration: 1, ease: [0.16, 1, 0.3, 1] },
                  opacity: { delay: impactTime + 0.25, duration: 0.5 },
                  rotate: { delay: impactTime + 1.2, duration: 45, repeat: Infinity, ease: "linear" },
                }}
              >
                <div className="absolute w-3 h-3 rounded-full bg-gold/35" style={{ top: -6, left: "50%", marginLeft: -6 }} />
                <div className="absolute w-2.5 h-2.5 rounded-full bg-gold/30" style={{ bottom: -5, left: "50%", marginLeft: -5 }} />
                <div className="absolute w-2.5 h-2.5 rounded-full bg-gold/30" style={{ top: "50%", left: -5, marginTop: -5 }} />
                <div className="absolute w-3 h-3 rounded-full bg-gold/35" style={{ top: "50%", right: -6, marginTop: -6 }} />
              </motion.div>
              <motion.div
                className="absolute rounded-full border border-gold/8"
                style={{ inset: 100 }}
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1, rotate: 360 }}
                transition={{
                  scale: { delay: impactTime + 0.2, duration: 0.8, ease: [0.16, 1, 0.3, 1] },
                  opacity: { delay: impactTime + 0.2, duration: 0.4 },
                  rotate: { delay: impactTime + 1, duration: 80, repeat: Infinity, ease: "linear" },
                }}
              />

              {/* AMBIENT GLOW */}
              <motion.div
                className="absolute rounded-full"
                style={{ inset: 120, background: "radial-gradient(circle, hsl(38 60% 55% / 0.12), transparent 70%)" }}
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 0.5, 0.8, 0.5], scale: [0.9, 1, 1.08, 1] }}
                transition={{ delay: impactTime + 1, duration: 5, repeat: Infinity, ease: "easeInOut" }}
              />

              {/* CORNER BRACKETS */}
              <svg className="absolute inset-0" width="520" height="520" viewBox="0 0 520 520" fill="none">
                {[
                  { x1: 20, y1: 20, x2: 75, y2: 20 }, { x1: 20, y1: 20, x2: 20, y2: 75 },
                  { x1: 500, y1: 20, x2: 445, y2: 20 }, { x1: 500, y1: 20, x2: 500, y2: 75 },
                  { x1: 20, y1: 500, x2: 75, y2: 500 }, { x1: 20, y1: 500, x2: 20, y2: 445 },
                  { x1: 500, y1: 500, x2: 445, y2: 500 }, { x1: 500, y1: 500, x2: 500, y2: 445 },
                ].map((l, i) => (
                  <motion.line key={i} {...l} stroke="hsl(38 60% 50% / 0.2)" strokeWidth="1.5"
                    initial={{ pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: 1 }}
                    transition={{ delay: impactTime + 1 + i * 0.05, duration: 0.5 }} />
                ))}
              </svg>
            </div>
          </div>
        </div>

        {/* Bestsellers strip below — separated from the animation area */}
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
