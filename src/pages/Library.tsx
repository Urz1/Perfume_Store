import { Navigation } from "@/components/layout/Navigation";
import { Footer } from "@/components/sections/Footer";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Link } from "react-router-dom";
import heroImage from "@/assets/hero-atmosphere.jpg";

const journalEntries = [
  {
    id: "grandmother-vanity",
    title: "My Grandmother's Vanity Table, 1994",
    author: "Elena V.",
    excerpt: "The crystal atomizer sat untouched for decades, yet the scent lingered in the wood. When I finally pressed the bulb, time collapsed...",
    category: "Memory",
    readTime: "8 min",
    image: heroImage,
  },
  {
    id: "night-fired",
    title: "What I Wore the Night I Got Fired",
    author: "Marcus T.",
    excerpt: "I remember choosing it deliberately—something bold, something that said I would not be diminished. Noir Absolu became my armor...",
    category: "Memoir",
    readTime: "6 min",
    image: heroImage,
  },
  {
    id: "art-of-layering",
    title: "The Art of Layering: A Master Class",
    author: "House Perfumer",
    excerpt: "Layering is not about addition—it's about conversation. Two scents must speak to each other, not over each other...",
    category: "Guide",
    readTime: "12 min",
    image: heroImage,
  },
  {
    id: "monsoon-mumbai",
    title: "Monsoon Season, Mumbai, 3 AM",
    author: "Priya S.",
    excerpt: "The petrichor was overwhelming, mixing with jasmine from the vendor's cart. I understood then why some fragrances can only exist in memory...",
    category: "Memory",
    readTime: "5 min",
    image: heroImage,
  },
  {
    id: "skin-chemistry",
    title: "Understanding Skin Chemistry",
    author: "Dr. Sarah Chen",
    excerpt: "Your skin's pH, your diet, even the medications you take—all of these transform how a fragrance evolves over the hours...",
    category: "Science",
    readTime: "10 min",
    image: heroImage,
  },
  {
    id: "kyoto-autumn",
    title: "What Kyoto Smells Like in Autumn",
    author: "James K.",
    excerpt: "Temple incense mixing with fallen maple leaves. The warm sake from the corner izakaya. This is the scent I've been trying to recreate...",
    category: "Travel",
    readTime: "7 min",
    image: heroImage,
  },
];

const categories = ["All", "Memory", "Memoir", "Guide", "Science", "Travel"];

const JournalCard = ({ 
  entry, 
  index 
}: { 
  entry: typeof journalEntries[0]; 
  index: number;
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(cardRef, { once: true, margin: "-50px" });

  return (
    <motion.article
      ref={cardRef}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.1, duration: 0.6 }}
      className="group"
    >
      <Link to={`/library/${entry.id}`} className="block">
        <div className="grid md:grid-cols-3 gap-6 items-center py-8 border-b border-parchment/10 hover:border-gold/30 transition-colors">
          {/* Image */}
          <div className="md:col-span-1 overflow-hidden rounded-sm aspect-video md:aspect-square">
            <motion.img
              src={entry.image}
              alt={entry.title}
              className="w-full h-full object-cover"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.6 }}
            />
          </div>
          
          {/* Content */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-4 mb-3">
              <span className="text-xs px-2 py-1 border border-gold/30 text-gold rounded-sm">
                {entry.category}
              </span>
              <span className="text-xs text-muted-foreground">{entry.readTime} read</span>
            </div>
            
            <h3 className="font-serif text-xl text-parchment group-hover:text-gold transition-colors mb-2">
              {entry.title}
            </h3>
            
            <p className="font-sans text-sm text-muted-foreground mb-4 line-clamp-2">
              {entry.excerpt}
            </p>
            
            <p className="text-caption text-parchment/60">
              By {entry.author}
            </p>
          </div>
        </div>
      </Link>
    </motion.article>
  );
};

const Library = () => {
  return (
    <main className="min-h-screen bg-ink">
      <div className="vignette" />
      <Navigation />
      
      {/* Hero */}
      <section className="pt-40 pb-20 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-caption text-gold uppercase tracking-widest mb-4"
          >
            The Library
          </motion.p>
          
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-serif text-display-lg text-parchment mb-6"
          >
            Scent Memoirs
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-sans text-body-lg text-muted-foreground max-w-2xl mx-auto"
          >
            Stories written in fragrance. Each entry is a testament to the power 
            of scent—how it captures moments, defines chapters, and becomes 
            inseparable from memory itself.
          </motion.p>
        </div>
      </section>

      {/* Categories */}
      <section className="px-6 pb-12">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="flex flex-wrap justify-center gap-4"
          >
            {categories.map((category) => (
              <button
                key={category}
                className="px-6 py-2 text-sm uppercase tracking-wider transition-all duration-300 border rounded-sm border-parchment/20 text-parchment/60 hover:border-gold hover:text-gold"
              >
                {category}
              </button>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Journal Grid */}
      <section className="px-6 pb-32">
        <div className="max-w-5xl mx-auto">
          {journalEntries.map((entry, i) => (
            <JournalCard key={entry.id} entry={entry} index={i} />
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 pb-32">
        <div className="max-w-2xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="font-serif text-2xl text-parchment mb-4">
              Share Your Scent Story
            </h2>
            <p className="text-muted-foreground mb-8">
              Have a fragrance that defined a moment in your life? 
              We invite you to contribute to our journal.
            </p>
            <Link to="/contact" className="btn-gold">
              Submit Your Story
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default Library;
