import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import { Navigation } from "@/components/layout/Navigation";
import { Footer } from "@/components/sections/Footer";
import { motion } from "framer-motion";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <main className="min-h-screen bg-ink">
      <div className="vignette" />
      <Navigation />

      <section className="pt-40 pb-32 px-6">
        <div className="max-w-2xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="border border-parchment/10 rounded-sm p-16"
          >
            <motion.span
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="font-serif text-display-xl text-gold/30 block mb-4"
            >
              404
            </motion.span>

            <h1 className="font-serif text-3xl text-parchment mb-4">
              Page Not Found
            </h1>

            <p className="text-muted-foreground mb-8 max-w-md mx-auto">
              The scent trail ends here. The page you're looking for doesn't exist
              or has been moved.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/" className="btn-gold">
                Return Home
              </Link>
              <Link to="/atelier" className="btn-bloom">
                Explore Collection
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default NotFound;
