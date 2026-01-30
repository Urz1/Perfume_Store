import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";

const navItems = [
  { label: "The Atelier", href: "/atelier" },
  { label: "Olfactory Compass", href: "/compass" },
  { label: "The Library", href: "/library" },
  { label: "Your Wardrobe", href: "/wardrobe" },
  { label: "The Ritual", href: "/ritual" },
];

export const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* Top Bar - Ephemeral */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.8 }}
        className="fixed top-0 left-0 right-0 z-50 px-6 py-3 flex items-center justify-between text-xs tracking-widest"
        style={{
          background: isScrolled
            ? "linear-gradient(180deg, hsl(240 10% 5% / 0.95) 0%, hsl(240 10% 5% / 0.8) 100%)"
            : "transparent",
          backdropFilter: isScrolled ? "blur(10px)" : "none",
        }}
      >
        <span className="text-muted-foreground font-sans italic">
          "Rain on Hot Pavement" — shared by <span className="text-gold">@nocturne.wanderer</span>
        </span>
        <div className="flex items-center gap-6">
          <Link to="/wardrobe" className="nav-link">Account</Link>
        </div>
      </motion.div>

      {/* Main Navigation */}
      <motion.header
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.8 }}
        className="fixed top-12 left-0 right-0 z-50 px-8 py-6"
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="group">
            <h1 className="font-serif text-2xl tracking-wide text-parchment">
              <span className="text-gradient-gold">Æther</span>
              <span className="text-parchment/60 font-light ml-1">& Essence</span>
            </h1>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-10">
            {navItems.map((item) => (
              <Link key={item.href} to={item.href} className="nav-link">
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden relative w-8 h-6 flex flex-col justify-between"
          >
            <motion.span
              animate={isMenuOpen ? { rotate: 45, y: 10 } : { rotate: 0, y: 0 }}
              className="block w-full h-px bg-parchment origin-left"
            />
            <motion.span
              animate={isMenuOpen ? { opacity: 0 } : { opacity: 1 }}
              className="block w-full h-px bg-parchment"
            />
            <motion.span
              animate={isMenuOpen ? { rotate: -45, y: -10 } : { rotate: 0, y: 0 }}
              className="block w-full h-px bg-parchment origin-left"
            />
          </button>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-ink/98 backdrop-blur-lg lg:hidden"
          >
            <nav className="h-full flex flex-col items-center justify-center gap-8">
              {navItems.map((item, i) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <Link
                    to={item.href}
                    onClick={() => setIsMenuOpen(false)}
                    className="font-serif text-3xl text-parchment hover:text-gold transition-colors"
                  >
                    {item.label}
                  </Link>
                </motion.div>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
