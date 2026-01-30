import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Link } from "react-router-dom";

const footerLinks = {
  discover: [
    { label: "The Atelier", href: "/atelier" },
    { label: "Olfactory Compass", href: "/compass" },
    { label: "The Sample Ritual", href: "/ritual" },
    { label: "Gift Curation", href: "/gift" },
  ],
  philosophy: [
    { label: "Our Perfumers", href: "/perfumers" },
    { label: "Refill Program", href: "/refill" },
    { label: "Scent Care Guide", href: "/care" },
    { label: "The Journal", href: "/library" },
  ],
  support: [
    { label: "Contact", href: "/contact" },
    { label: "Shipping", href: "/shipping" },
    { label: "Returns", href: "/returns" },
    { label: "Accessibility", href: "/accessibility" },
  ],
};

export const Footer = () => {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <footer ref={ref} className="relative bg-ink border-t border-parchment/10">
      {/* Quote Section */}
      <div className="py-20 px-6 text-center border-b border-parchment/5">
        <motion.blockquote
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1 }}
          className="max-w-3xl mx-auto"
        >
          <p className="font-serif text-heading text-parchment/80 italic mb-6">
            "Perfume is the art that makes memory speak."
          </p>
          <cite className="text-caption text-gold not-italic uppercase tracking-widest">
            — The House Philosophy
          </cite>
        </motion.blockquote>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              <Link to="/" className="inline-block">
                <h3 className="font-serif text-2xl text-parchment mb-4">
                  <span className="text-gradient-gold">Æther</span>
                  <span className="text-parchment/60 font-light ml-1">& Essence</span>
                </h3>
              </Link>
            </motion.div>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="font-sans text-sm text-muted-foreground max-w-xs mb-6"
            >
              A house devoted to the art of olfaction. Each composition is a meditation 
              on memory, crafted without compromise.
            </motion.p>

            {/* Newsletter */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="flex gap-2"
            >
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 bg-ink-light border border-parchment/10 px-4 py-3 text-sm text-parchment placeholder:text-muted-foreground focus:outline-none focus:border-gold/50 transition-colors"
              />
              <button className="btn-bloom px-6">
                Subscribe
              </button>
            </motion.div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links], categoryIndex) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 + categoryIndex * 0.1, duration: 0.6 }}
            >
              <h4 className="text-caption text-gold uppercase tracking-widest mb-4">
                {category}
              </h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      to={link.href}
                      className="font-sans text-sm text-muted-foreground hover:text-parchment transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="mt-16 pt-8 border-t border-parchment/5 flex flex-col md:flex-row items-center justify-between gap-4"
        >
          <p className="text-xs text-muted-foreground">
            © 2025 Æther & Essence. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link to="/privacy" className="text-xs text-muted-foreground hover:text-parchment transition-colors">
              Privacy
            </Link>
            <Link to="/terms" className="text-xs text-muted-foreground hover:text-parchment transition-colors">
              Terms
            </Link>
            <Link to="/cookies" className="text-xs text-muted-foreground hover:text-parchment transition-colors">
              Cookies
            </Link>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};
