import { Navigation } from "@/components/layout/Navigation";
import { Footer } from "@/components/sections/Footer";
import { motion } from "framer-motion";
import { useToast } from "@/hooks/use-toast";

const Wardrobe = () => {
  const { toast } = useToast();

  const handleAuthAction = () => {
    toast({
      title: "Coming Soon",
      description: "Account features are being crafted. Check back soon for your personal fragrance wardrobe.",
    });
  };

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
            Your Wardrobe
          </motion.p>
          
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-serif text-display-lg text-parchment mb-6"
          >
            Your Fragrance Collection
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-sans text-body-lg text-muted-foreground max-w-2xl mx-auto"
          >
            Build your personal fragrance wardrobe. Track your collection, 
            tag scents for occasions, and receive reminders when your 
            signature is running low.
          </motion.p>
        </div>
      </section>

      {/* Empty State */}
      <section className="px-6 pb-32">
        <div className="max-w-2xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="border border-parchment/10 rounded-sm p-16 text-center"
          >
            <div className="w-24 h-24 mx-auto mb-8 rounded-full border border-gold/30 flex items-center justify-center">
              <motion.div
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="text-4xl"
              >
                ✨
              </motion.div>
            </div>
            
            <h2 className="font-serif text-2xl text-parchment mb-4">
              Your Wardrobe Awaits
            </h2>
            
            <p className="text-muted-foreground mb-8 max-w-md mx-auto">
              Sign in to start building your fragrance collection. Track what you own, 
              what you've sampled, and what's on your wish list.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button onClick={handleAuthAction} className="btn-bloom">
                Sign In
              </button>
              <button onClick={handleAuthAction} className="btn-gold">
                Create Account
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Preview */}
      <section className="px-6 pb-32 bg-ink-light/50">
        <div className="max-w-6xl mx-auto py-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-serif text-3xl text-parchment text-center mb-16"
          >
            What You Can Do
          </motion.h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Occasion Tagging",
                description: "Tag your fragrances for specific moments job interviews, date nights, Sunday mornings.",
                icon: "🏷️",
              },
              {
                title: "Seasonal Rotation",
                description: "Organize your collection by season. We'll remind you when it's time to rotate.",
                icon: "🍂",
              },
              {
                title: "Depletion Alerts",
                description: "Track your usage and receive gentle reminders when your signature is running low.",
                icon: "📊",
              },
              {
                title: "Layering Notes",
                description: "Record your favorite combinations and the ratios that work for your chemistry.",
                icon: "🎨",
              },
              {
                title: "Scent Memories",
                description: "Attach memories and locations to each fragrance in your collection.",
                icon: "📍",
              },
              {
                title: "Wish List",
                description: "Keep track of fragrances you want to explore. We'll notify you of sales.",
                icon: "💫",
              },
            ].map((feature, i) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-6 border border-parchment/10 rounded-sm"
              >
                <span className="text-3xl mb-4 block">{feature.icon}</span>
                <h3 className="font-serif text-lg text-parchment mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default Wardrobe;
