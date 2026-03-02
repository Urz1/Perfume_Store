import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { ShoppingBag, User, Sun, Moon, Search, ChevronDown, X, Truck, ShieldCheck, Gift, RotateCcw } from "lucide-react";
import { useCart } from "@/contexts/CartContext";
import { useAuth } from "@/contexts/AuthContext";
import { useTheme } from "@/contexts/ThemeContext";
import { Logo } from "@/components/common/Logo";
import { fragranceFamilies, getBestsellers, getNewArrivals } from "@/data/fragrances";
import { SHIPPING_THRESHOLD_FREE } from "@/lib/constants";

const trustMessages = [
  { icon: Truck, text: `Free Shipping Over $${SHIPPING_THRESHOLD_FREE}` },
  { icon: Gift, text: "Complimentary Samples with Every Order" },
  { icon: ShieldCheck, text: "30-Day Money-Back Guarantee" },
  { icon: RotateCcw, text: "Sample Credit Toward Full Bottles" },
];

const navItems = [
  { label: "Shop", href: "/atelier", hasDropdown: true },
  { label: "Find Your Scent", href: "/compass", hasDropdown: false },
  { label: "Sample Sets", href: "/ritual", hasDropdown: false },
  { label: "Stories", href: "/library", hasDropdown: false },
  { label: "Contact", href: "/contact", hasDropdown: false },
];

const shopCategories = [
  { label: "All Fragrances", href: "/atelier", description: "Browse our full collection" },
  { label: "Bestsellers", href: "/atelier?filter=bestsellers", description: "Our most loved scents" },
  { label: "New Arrivals", href: "/atelier?filter=new", description: "Just landed in store" },
];

const shopByFamily = fragranceFamilies.filter(f => f !== "All").map(f => ({
  label: f,
  href: `/atelier?family=${f.toLowerCase()}`,
}));

export const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showShopDropdown, setShowShopDropdown] = useState(false);
  const [trustIndex, setTrustIndex] = useState(0);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const dropdownTimer = useRef<ReturnType<typeof setTimeout>>();
  const { itemCount } = useCart();
  const { isAuthenticated } = useAuth();
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setTrustIndex((i) => (i + 1) % trustMessages.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const handleShopEnter = () => {
    clearTimeout(dropdownTimer.current);
    setShowShopDropdown(true);
  };

  const handleShopLeave = () => {
    dropdownTimer.current = setTimeout(() => setShowShopDropdown(false), 200);
  };

  const bestsellers = getBestsellers().slice(0, 3);

  return (
    <>
      {/* Announcement / Trust Bar */}
      <div className="fixed top-0 left-0 right-0 z-[60] bg-foreground text-background">
        <div className="max-w-7xl mx-auto px-4 py-2 flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={trustIndex}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3 }}
              className="flex items-center gap-2 text-xs sm:text-sm font-medium"
            >
              {(() => {
                const Icon = trustMessages[trustIndex].icon;
                return <Icon className="w-3.5 h-3.5" />;
              })()}
              <span>{trustMessages[trustIndex].text}</span>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Main Navigation */}
      <motion.header
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.6 }}
        className="fixed top-[36px] left-0 right-0 z-50 px-6 transition-all duration-300"
        style={{
          background: isScrolled
            ? "hsl(var(--background) / 0.95)"
            : "hsl(var(--background) / 0.8)",
          backdropFilter: "blur(16px)",
          borderBottom: isScrolled ? "1px solid hsl(var(--border))" : "none",
          boxShadow: isScrolled ? "var(--shadow-soft)" : "none",
        }}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="group shrink-0" aria-label="Home">
            <Logo iconSize={30} />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {navItems.map((item) => (
              <div
                key={item.href}
                className="relative"
                onMouseEnter={item.hasDropdown ? handleShopEnter : undefined}
                onMouseLeave={item.hasDropdown ? handleShopLeave : undefined}
              >
                <Link
                  to={item.href}
                  className="nav-link flex items-center gap-1"
                >
                  {item.label}
                  {item.hasDropdown && (
                    <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${showShopDropdown ? "rotate-180" : ""}`} />
                  )}
                </Link>

                {/* Shop Mega Dropdown */}
                {item.hasDropdown && (
                  <AnimatePresence>
                    {showShopDropdown && (
                      <motion.div
                        ref={dropdownRef}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        transition={{ duration: 0.2 }}
                        onMouseEnter={handleShopEnter}
                        onMouseLeave={handleShopLeave}
                        className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-[580px] bg-background border border-border rounded-lg shadow-lg p-6"
                      >
                        <div className="grid grid-cols-2 gap-8">
                          {/* Left: Categories */}
                          <div>
                            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-3">Shop</p>
                            <div className="space-y-1">
                              {shopCategories.map((cat) => (
                                <Link
                                  key={cat.href}
                                  to={cat.href}
                                  onClick={() => setShowShopDropdown(false)}
                                  className="block px-3 py-2.5 rounded-md hover:bg-muted transition-colors group"
                                >
                                  <span className="text-sm font-medium text-foreground group-hover:text-gold transition-colors">{cat.label}</span>
                                  <p className="text-xs text-muted-foreground mt-0.5">{cat.description}</p>
                                </Link>
                              ))}
                            </div>

                            <div className="border-t border-border mt-4 pt-4">
                              <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-3">By Family</p>
                              <div className="flex flex-wrap gap-2">
                                {shopByFamily.map((fam) => (
                                  <Link
                                    key={fam.href}
                                    to={fam.href}
                                    onClick={() => setShowShopDropdown(false)}
                                    className="text-xs px-3 py-1.5 rounded-full border border-border text-muted-foreground hover:border-gold hover:text-gold transition-colors"
                                  >
                                    {fam.label}
                                  </Link>
                                ))}
                              </div>
                            </div>
                          </div>

                          {/* Right: Bestsellers */}
                          <div>
                            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-3">Popular</p>
                            <div className="space-y-3">
                              {bestsellers.map((f) => (
                                <Link
                                  key={f.id}
                                  to={`/atelier/${f.id}`}
                                  onClick={() => setShowShopDropdown(false)}
                                  className="flex items-center gap-3 p-2 rounded-md hover:bg-muted transition-colors group"
                                >
                                  <img src={f.image} alt={f.name} className="w-12 h-12 rounded-md object-cover" />
                                  <div>
                                    <p className="text-sm font-medium text-foreground group-hover:text-gold transition-colors">{f.name}</p>
                                    <p className="text-xs text-muted-foreground">{f.house} · ${f.price}</p>
                                  </div>
                                </Link>
                              ))}
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                )}
              </div>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2">
            <button
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
              className="p-2 rounded-full hover:bg-muted transition-colors"
            >
              {theme === "light" ? (
                <Moon className="w-[18px] h-[18px] text-foreground/60" />
              ) : (
                <Sun className="w-[18px] h-[18px] text-foreground/60" />
              )}
            </button>

            <Link to="/wardrobe" className="p-2 rounded-full hover:bg-muted transition-colors">
              <User className="w-[18px] h-[18px] text-foreground/60" />
            </Link>

            <Link to="/cart" className="relative p-2 rounded-full hover:bg-muted transition-colors">
              <ShoppingBag className="w-[18px] h-[18px] text-foreground/60" />
              {itemCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-[18px] h-[18px] bg-gold text-white text-[10px] rounded-full flex items-center justify-center font-semibold">
                  {itemCount}
                </span>
              )}
            </Link>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMenuOpen}
              className="lg:hidden relative w-6 h-5 flex flex-col justify-between ml-1"
            >
              <motion.span
                animate={isMenuOpen ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }}
                className="block w-full h-0.5 bg-foreground origin-center rounded"
              />
              <motion.span
                animate={isMenuOpen ? { opacity: 0 } : { opacity: 1 }}
                className="block w-full h-0.5 bg-foreground rounded"
              />
              <motion.span
                animate={isMenuOpen ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }}
                className="block w-full h-0.5 bg-foreground origin-center rounded"
              />
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-background/98 backdrop-blur-lg lg:hidden"
            style={{ paddingTop: 100 }}
          >
            <button
              onClick={() => setIsMenuOpen(false)}
              className="absolute top-28 right-6"
              aria-label="Close menu"
            >
              <X className="w-6 h-6 text-foreground" />
            </button>

            <nav className="h-full flex flex-col items-center justify-center gap-6 px-6">
              {navItems.map((item, i) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  transition={{ delay: i * 0.06 }}
                >
                  <Link
                    to={item.href}
                    onClick={() => setIsMenuOpen(false)}
                    className="font-serif text-2xl text-foreground hover:text-gold transition-colors"
                  >
                    {item.label}
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="flex gap-4 mt-6"
              >
                <Link to="/wardrobe" onClick={() => setIsMenuOpen(false)} className="btn-bloom">
                  Account
                </Link>
                <Link to="/cart" onClick={() => setIsMenuOpen(false)} className="btn-gold">
                  Cart {itemCount > 0 && `(${itemCount})`}
                </Link>
              </motion.div>

              {/* Mobile trust signals */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="mt-8 grid grid-cols-2 gap-3 w-full max-w-sm"
              >
                {trustMessages.map((msg, i) => (
                  <div key={i} className="flex items-center gap-2 text-xs text-muted-foreground">
                    <msg.icon className="w-3.5 h-3.5 text-gold shrink-0" />
                    <span>{msg.text}</span>
                  </div>
                ))}
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
