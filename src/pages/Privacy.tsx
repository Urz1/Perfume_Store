import { Navigation } from "@/components/layout/Navigation";
import { Footer } from "@/components/sections/Footer";
import { motion } from "framer-motion";

const Privacy = () => {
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
            Privacy Policy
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
            className="prose prose-invert prose-gold max-w-none"
          >
            <div className="space-y-8 text-muted-foreground">
              <div>
                <h2 className="font-serif text-xl text-parchment mb-4">Information We Collect</h2>
                <p className="mb-4">
                  We collect information you provide directly to us, such as when you create an account, 
                  make a purchase, subscribe to our newsletter, or contact us with inquiries.
                </p>
                <p>
                  This may include: name, email address, shipping address, payment information, 
                  fragrance preferences, and any other information you choose to provide.
                </p>
              </div>
              
              <div>
                <h2 className="font-serif text-xl text-parchment mb-4">How We Use Your Information</h2>
                <ul className="space-y-2">
                  <li>• To process and fulfill your orders</li>
                  <li>• To send you order confirmations and shipping updates</li>
                  <li>• To personalize your fragrance recommendations</li>
                  <li>• To communicate with you about products, services, and events</li>
                  <li>• To improve our website and customer experience</li>
                </ul>
              </div>
              
              <div>
                <h2 className="font-serif text-xl text-parchment mb-4">Information Sharing</h2>
                <p>
                  We do not sell, trade, or otherwise transfer your personal information to outside parties. 
                  This does not include trusted third parties who assist us in operating our website, 
                  conducting our business, or servicing you, so long as those parties agree to keep 
                  this information confidential.
                </p>
              </div>
              
              <div>
                <h2 className="font-serif text-xl text-parchment mb-4">Data Security</h2>
                <p>
                  We implement a variety of security measures to maintain the safety of your personal 
                  information. Your personal information is contained behind secured networks and is 
                  only accessible by a limited number of persons who have special access rights.
                </p>
              </div>
              
              <div>
                <h2 className="font-serif text-xl text-parchment mb-4">Your Rights</h2>
                <p className="mb-4">You have the right to:</p>
                <ul className="space-y-2">
                  <li>• Access the personal information we hold about you</li>
                  <li>• Request correction of inaccurate information</li>
                  <li>• Request deletion of your information</li>
                  <li>• Opt out of marketing communications</li>
                  <li>• Export your data in a portable format</li>
                </ul>
              </div>
              
              <div>
                <h2 className="font-serif text-xl text-parchment mb-4">Contact Us</h2>
                <p>
                  If you have any questions about this Privacy Policy, please contact us at 
                  privacy@aetheressence.com or write to us at our postal address.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default Privacy;
