import { Navigation } from "@/components/layout/Navigation";
import { Footer } from "@/components/sections/Footer";
import { motion } from "framer-motion";

const Terms = () => {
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
            Terms of Service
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
              <h2 className="font-serif text-xl text-parchment mb-4">Agreement to Terms</h2>
              <p>
                By accessing and using the Æther & Essence website, you agree to be bound by these 
                Terms of Service. If you do not agree to all the terms and conditions, you may not 
                access the website or use any services.
              </p>
            </div>
            
            <div>
              <h2 className="font-serif text-xl text-parchment mb-4">Use License</h2>
              <p className="mb-4">
                Permission is granted to temporarily view the materials on Æther & Essence's website 
                for personal, non-commercial transitory viewing only.
              </p>
              <p>
                This license shall automatically terminate if you violate any of these restrictions 
                and may be terminated by Æther & Essence at any time.
              </p>
            </div>
            
            <div>
              <h2 className="font-serif text-xl text-parchment mb-4">Product Descriptions</h2>
              <p>
                We attempt to be as accurate as possible in describing our fragrances. However, 
                we do not warrant that product descriptions or other content is accurate, complete, 
                reliable, current, or error-free. Scent perception is subjective and may vary 
                based on individual skin chemistry.
              </p>
            </div>
            
            <div>
              <h2 className="font-serif text-xl text-parchment mb-4">Pricing</h2>
              <p>
                All prices are shown in USD unless otherwise indicated. We reserve the right to 
                change prices at any time without notice. In the event a product is listed at an 
                incorrect price, we reserve the right to refuse or cancel any orders placed.
              </p>
            </div>
            
            <div>
              <h2 className="font-serif text-xl text-parchment mb-4">Limitation of Liability</h2>
              <p>
                In no event shall Æther & Essence be liable for any damages arising out of the use 
                or inability to use the materials on our website, even if we have been notified 
                of the possibility of such damage.
              </p>
            </div>
            
            <div>
              <h2 className="font-serif text-xl text-parchment mb-4">Governing Law</h2>
              <p>
                These terms and conditions are governed by and construed in accordance with the 
                laws of France, and you irrevocably submit to the exclusive jurisdiction of the 
                courts in that location.
              </p>
            </div>
            
            <div>
              <h2 className="font-serif text-xl text-parchment mb-4">Changes to Terms</h2>
              <p>
                We reserve the right to revise these terms at any time. By using this website 
                you are agreeing to be bound by the then current version of these Terms of Service.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default Terms;
