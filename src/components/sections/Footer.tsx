import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Logo } from "@/components/common/Logo";
import { useToast } from "@/hooks/use-toast";
import { Instagram, Mail, MapPin, Phone } from "lucide-react";

const footerLinks = {
  Shop: [
    { label: "All Fragrances", href: "/atelier" },
    { label: "Bestsellers", href: "/atelier?filter=bestsellers" },
    { label: "New Arrivals", href: "/atelier?filter=new" },
    { label: "Sample Sets", href: "/ritual" },
    { label: "Gifts", href: "/gift" },
  ],
  Discover: [
    { label: "Find Your Scent", href: "/compass" },
    { label: "Our Team", href: "/perfumers" },
    { label: "Stories & Guides", href: "/library" },
    { label: "Fragrance Care", href: "/care" },
    { label: "Refill & Recycle", href: "/refill" },
  ],
  Help: [
    { label: "Contact Us", href: "/contact" },
    { label: "Shipping Info", href: "/shipping" },
    { label: "Returns & Exchanges", href: "/returns" },
    { label: "Accessibility", href: "/accessibility" },
    { label: "FAQ", href: "/contact" },
  ],
};

export const Footer = () => {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const [email, setEmail] = useState("");
  const { toast } = useToast();

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    toast({ title: "Subscribed!", description: "You'll receive our latest updates and exclusive offers." });
    setEmail("");
  };

  return (
    <footer ref={ref} className="bg-foreground text-background">
      {/* Newsletter Strip */}
      <div className="border-b border-background/10">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="grid md:grid-cols-2 gap-8 items-center"
          >
            <div>
              <h3 className="font-serif text-xl mb-2">Stay in the Loop</h3>
              <p className="text-sm opacity-60">New arrivals, exclusive offers, and fragrance tips. No spam, unsubscribe anytime.</p>
            </div>
            <form onSubmit={handleSubscribe} className="flex gap-2">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                className="flex-1 bg-background/10 border border-background/20 px-4 py-3 text-sm text-background placeholder:text-background/40 rounded-lg focus:outline-none focus:border-gold/60 transition-colors"
                required
              />
              <button type="submit" className="px-6 py-3 bg-gold text-foreground text-sm font-medium rounded-lg hover:bg-gold/90 transition-colors shrink-0">
                Subscribe
              </button>
            </form>
          </motion.div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-6 py-14">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-10">
          {/* Brand */}
          <div className="col-span-2 md:col-span-4 lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1, duration: 0.5 }}
            >
              <Link to="/" className="inline-block mb-4" aria-label="Home">
                <Logo iconSize={28} />
              </Link>
              <p className="text-sm opacity-50 max-w-xs mb-6 leading-relaxed">
                Curating the world's finest fragrances from Addis Ababa. 
                Simple shopping, great scents, no pretentiousness.
              </p>
              <div className="space-y-2">
                <a href="mailto:hello@aetheressence.com" className="flex items-center gap-2 text-sm opacity-50 hover:opacity-80 transition-opacity">
                  <Mail className="w-4 h-4" /> hello@aetheressence.com
                </a>
                <div className="flex items-center gap-2 text-sm opacity-50">
                  <MapPin className="w-4 h-4 shrink-0" /> Bole Road, Atlas Area, Addis Ababa
                </div>
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm opacity-50 hover:opacity-80 transition-opacity">
                  <Instagram className="w-4 h-4" /> @aetheressence
                </a>
              </div>
            </motion.div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links], idx) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 15 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 + idx * 0.08, duration: 0.5 }}
            >
              <h4 className="text-xs font-semibold uppercase tracking-widest opacity-40 mb-4">{category}</h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.href + link.label}>
                    <Link to={link.href} className="text-sm opacity-60 hover:opacity-100 hover:text-gold transition-all">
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
          transition={{ delay: 0.5, duration: 0.5 }}
          className="mt-14 pt-6 border-t border-background/10 flex flex-col sm:flex-row items-center justify-between gap-4"
        >
          <p className="text-xs opacity-40">
            &copy; 2026 Æther & Essence. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            <Link to="/privacy" className="text-xs opacity-40 hover:opacity-70 transition-opacity">Privacy</Link>
            <Link to="/terms" className="text-xs opacity-40 hover:opacity-70 transition-opacity">Terms</Link>
            <Link to="/cookies" className="text-xs opacity-40 hover:opacity-70 transition-opacity">Cookies</Link>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};
