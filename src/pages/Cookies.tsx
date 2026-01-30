import { Navigation } from "@/components/layout/Navigation";
import { Footer } from "@/components/sections/Footer";
import { motion } from "framer-motion";

const Cookies = () => {
  return (
    <main className="min-h-screen bg-ink">
      <div className="vignette" />
      <Navigation />
      
      {/* Hero */}
      <section className="pt-40 pb-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-caption text-gold uppercase tracking-widest mb-4"
          >
            Legal
          </motion.p>
          
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-serif text-display-lg text-parchment mb-6"
          >
            Cookie Policy
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-sans text-body text-muted-foreground"
          >
            Last updated: January 2025
          </motion.p>
        </div>
      </section>

      {/* Content */}
      <section className="px-6 pb-32">
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="space-y-8 text-muted-foreground"
          >
            <div>
              <h2 className="font-serif text-xl text-parchment mb-4">What Are Cookies</h2>
              <p>
                Cookies are small text files that are placed on your computer or mobile device when 
                you visit a website. They are widely used to make websites work more efficiently 
                and to provide information to the owners of the site.
              </p>
            </div>
            
            <div>
              <h2 className="font-serif text-xl text-parchment mb-4">How We Use Cookies</h2>
              <p className="mb-4">We use cookies for the following purposes:</p>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <span className="text-gold font-bold">Essential:</span>
                  <span>Required for the website to function properly, including shopping cart and checkout.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-gold font-bold">Preferences:</span>
                  <span>Remember your settings and preferences, like your fragrance wardrobe selections.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-gold font-bold">Analytics:</span>
                  <span>Help us understand how visitors interact with our website (we use privacy-focused analytics).</span>
                </li>
              </ul>
            </div>
            
            <div>
              <h2 className="font-serif text-xl text-parchment mb-4">Third-Party Cookies</h2>
              <p>
                We do not use advertising cookies or allow third-party advertising networks to 
                place cookies on our website. Our commitment to your privacy means we avoid 
                invasive tracking practices.
              </p>
            </div>
            
            <div>
              <h2 className="font-serif text-xl text-parchment mb-4">Managing Cookies</h2>
              <p className="mb-4">
                Most web browsers allow you to control cookies through their settings. You can:
              </p>
              <ul className="space-y-2">
                <li>• View what cookies are stored on your device</li>
                <li>• Delete all or specific cookies</li>
                <li>• Block cookies from being set</li>
                <li>• Set preferences for certain websites</li>
              </ul>
              <p className="mt-4">
                Please note that blocking all cookies may affect your experience on our website, 
                particularly features like the shopping cart and saved preferences.
              </p>
            </div>
            
            <div>
              <h2 className="font-serif text-xl text-parchment mb-4">Cookie Duration</h2>
              <p>
                Session cookies are temporary and are deleted when you close your browser. 
                Persistent cookies remain on your device for a set period or until you delete them. 
                Our persistent cookies expire after 12 months.
              </p>
            </div>
            
            <div>
              <h2 className="font-serif text-xl text-parchment mb-4">Updates to This Policy</h2>
              <p>
                We may update this Cookie Policy from time to time. Any changes will be posted 
                on this page with an updated revision date.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default Cookies;
