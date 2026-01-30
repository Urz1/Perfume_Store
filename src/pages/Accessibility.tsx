import { Navigation } from "@/components/layout/Navigation";
import { Footer } from "@/components/sections/Footer";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const Accessibility = () => {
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
            Our Commitment
          </motion.p>
          
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-serif text-display-lg text-parchment mb-6"
          >
            Accessibility Statement
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-sans text-body-lg text-muted-foreground max-w-2xl mx-auto"
          >
            We believe the art of fragrance should be accessible to everyone. 
            We are committed to making our website usable by all people.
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
            className="space-y-12 text-muted-foreground"
          >
            <div>
              <h2 className="font-serif text-2xl text-parchment mb-4">Our Standards</h2>
              <p className="mb-4">
                Æther & Essence strives to conform to the Web Content Accessibility Guidelines (WCAG) 2.1, 
                Level AA. These guidelines explain how to make web content more accessible for people with 
                disabilities and more user-friendly for everyone.
              </p>
            </div>
            
            <div>
              <h2 className="font-serif text-2xl text-parchment mb-4">What We Do</h2>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <span className="text-gold mt-1">•</span>
                  <span>Use semantic HTML to ensure proper document structure for screen readers</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-gold mt-1">•</span>
                  <span>Provide text alternatives for all non-text content, including images and icons</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-gold mt-1">•</span>
                  <span>Ensure sufficient color contrast ratios for text readability</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-gold mt-1">•</span>
                  <span>Make all interactive elements keyboard accessible</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-gold mt-1">•</span>
                  <span>Respect user preferences for reduced motion</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-gold mt-1">•</span>
                  <span>Provide descriptive scent descriptions using synesthetic metaphors</span>
                </li>
              </ul>
            </div>
            
            <div>
              <h2 className="font-serif text-2xl text-parchment mb-4">Scent Descriptions</h2>
              <p className="mb-4">
                As olfaction is an invisible sense, we take special care in our fragrance descriptions. 
                Each scent profile includes structured alternative text describing the fragrance pyramid, 
                and our perfume descriptions use rich, sensory language to convey the experience of each 
                composition beyond mere ingredient lists.
              </p>
            </div>
            
            <div>
              <h2 className="font-serif text-2xl text-parchment mb-4">Feedback & Assistance</h2>
              <p className="mb-4">
                We are continually improving the user experience for everyone, and applying the relevant 
                accessibility standards. If you encounter any difficulty using our site, or have suggestions 
                for improvement, please contact us:
              </p>
              <div className="p-6 border border-parchment/10 rounded-sm">
                <p className="text-parchment mb-2">Email: accessibility@aetheressence.com</p>
                <p className="text-parchment">Phone: +1 (800) 555-SCENT</p>
              </div>
            </div>
            
            <div>
              <h2 className="font-serif text-2xl text-parchment mb-4">Third-Party Content</h2>
              <p>
                While we strive to make all content on our website accessible, some third-party content 
                or applications may not fully meet accessibility standards. We work with our partners 
                to improve accessibility wherever possible.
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
              Report an Issue
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default Accessibility;
