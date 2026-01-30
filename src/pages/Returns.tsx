import { Navigation } from "@/components/layout/Navigation";
import { Footer } from "@/components/sections/Footer";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const Returns = () => {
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
            Our Promise
          </motion.p>
          
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-serif text-display-lg text-parchment mb-6"
          >
            Returns & Exchanges
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-sans text-body-lg text-muted-foreground max-w-2xl mx-auto"
          >
            We want you to love what you receive. If something isn't right, 
            we'll make it right.
          </motion.p>
        </div>
      </section>

      {/* Policy */}
      <section className="px-6 pb-32">
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="space-y-12"
          >
            <div className="border-b border-parchment/10 pb-8">
              <h2 className="font-serif text-2xl text-parchment mb-4">Full Bottle Returns</h2>
              <p className="text-muted-foreground mb-4">
                Unopened bottles may be returned within 30 days of delivery for a full refund. 
                The bottle must be in its original packaging with seals intact.
              </p>
              <p className="text-muted-foreground">
                For opened bottles, we offer a one-time exchange within 14 days if the fragrance 
                doesn't work with your skin chemistry. We believe in the importance of finding 
                your perfect match.
              </p>
            </div>
            
            <div className="border-b border-parchment/10 pb-8">
              <h2 className="font-serif text-2xl text-parchment mb-4">Discovery Sets</h2>
              <p className="text-muted-foreground">
                Discovery sets are non-refundable due to their nature as sampling products. 
                However, if you receive a damaged or incorrect set, we'll replace it immediately.
              </p>
            </div>
            
            <div className="border-b border-parchment/10 pb-8">
              <h2 className="font-serif text-2xl text-parchment mb-4">Damaged Items</h2>
              <p className="text-muted-foreground mb-4">
                If your order arrives damaged, please contact us within 48 hours with photos. 
                We'll arrange a replacement at no additional cost and provide a prepaid label 
                for returning the damaged item.
              </p>
              <p className="text-sm text-gold">
                Note: Please save all packaging materials until your replacement arrives.
              </p>
            </div>
            
            <div className="border-b border-parchment/10 pb-8">
              <h2 className="font-serif text-2xl text-parchment mb-4">Gifts</h2>
              <p className="text-muted-foreground">
                Gifts may be exchanged for store credit. The recipient will receive a gift card 
                equal to the purchase price, which can be used toward any item in our collection.
              </p>
            </div>
            
            <div>
              <h2 className="font-serif text-2xl text-parchment mb-4">How to Start a Return</h2>
              <ol className="text-muted-foreground space-y-3 list-decimal list-inside">
                <li>Sign into your account and locate your order</li>
                <li>Select the item(s) you wish to return</li>
                <li>Print the prepaid shipping label</li>
                <li>Package securely and drop off at any carrier location</li>
              </ol>
              <p className="text-muted-foreground mt-4">
                Refunds are processed within 5-7 business days of receiving the return.
              </p>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-12 text-center"
          >
            <Link to="/contact" className="btn-bloom">
              Contact Support
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default Returns;
