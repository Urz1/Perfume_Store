import { Navigation } from "@/components/layout/Navigation";
import { Footer } from "@/components/sections/Footer";
import { SEO } from "@/components/common/SEO";
import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Link, useParams, Navigate } from "react-router-dom";
import { journalEntries, journalCategories, getJournalEntriesByCategory, getJournalEntryById } from "@/data/journal";
import type { JournalEntry } from "@/types";

const JournalCard = ({
  entry,
  index
}: {
  entry: JournalEntry;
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
          <div className="md:col-span-1 overflow-hidden rounded-sm aspect-video md:aspect-square">
            <motion.img
              src={entry.image}
              alt={entry.title}
              className="w-full h-full object-cover"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.6 }}
            />
          </div>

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

const JournalDetail = ({ entry }: { entry: JournalEntry }) => {
  return (
    <>
      <SEO
        title={entry.title}
        description={entry.excerpt}
      />
      <main className="min-h-screen bg-ink">
        <div className="vignette" />
        <Navigation />

        <section className="pt-40 pb-12 px-6">
          <div className="max-w-3xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Link
                to="/library"
                className="text-caption text-gold uppercase tracking-widest hover:text-gold-bright transition-colors inline-flex items-center gap-2 mb-8"
              >
                ← Back to Library
              </Link>

              <div className="flex items-center gap-4 mb-6">
                <span className="text-xs px-2 py-1 border border-gold/30 text-gold rounded-sm">
                  {entry.category}
                </span>
                <span className="text-xs text-muted-foreground">{entry.readTime} read</span>
              </div>

              <h1 className="font-serif text-display text-parchment mb-4">
                {entry.title}
              </h1>

              <p className="text-muted-foreground mb-8">
                By <span className="text-parchment">{entry.author}</span>
              </p>
            </motion.div>
          </div>
        </section>

        <section className="px-6 pb-8">
          <div className="max-w-3xl mx-auto">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="aspect-[21/9] overflow-hidden rounded-sm mb-12"
            >
              <img
                src={entry.image}
                alt={entry.title}
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>
        </section>

        <section className="px-6 pb-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="max-w-3xl mx-auto"
          >
            <div className="font-sans text-body-lg text-parchment/85 leading-relaxed space-y-6">
              {(entry.content || entry.excerpt).split("\n\n").map((paragraph, i) => {
                if (paragraph.startsWith("**") && paragraph.endsWith("**")) {
                  return (
                    <h3 key={i} className="font-serif text-xl text-gold mt-8 mb-2">
                      {paragraph.replace(/\*\*/g, "")}
                    </h3>
                  );
                }
                return (
                  <p key={i}>{paragraph}</p>
                );
              })}
            </div>

            <div className="mt-16 pt-8 border-t border-parchment/10 flex flex-col sm:flex-row gap-4 justify-center text-center">
              <Link to="/library" className="btn-bloom">
                More Stories
              </Link>
              <Link to="/atelier" className="btn-gold">
                Explore Fragrances
              </Link>
            </div>
          </motion.div>
        </section>

        <Footer />
      </main>
    </>
  );
};

const Library = () => {
  const { id } = useParams();
  const [selectedCategory, setSelectedCategory] = useState("All");

  if (id) {
    const entry = getJournalEntryById(id);
    if (!entry) return <Navigate to="/library" replace />;
    return <JournalDetail entry={entry} />;
  }

  const filteredEntries = getJournalEntriesByCategory(selectedCategory);

  return (
    <>
      <SEO
        title="The Library - Ethiopian Scent Memoirs"
        description="Stories written in Ethiopian aromatic heritage. From buna ceremonies to Meskel bonfires, each entry is a testament to the power of scent."
        keywords="Ethiopian fragrance, scent memories, frankincense stories, buna ceremony, Meskel"
      />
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
              Stories written in Ethiopian aromatic heritage. From buna ceremonies 
              to Lalibela dawn prayers — how the scents of the Horn of Africa capture 
              moments and become inseparable from memory.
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
              {journalCategories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-6 py-2 text-sm uppercase tracking-wider transition-all duration-300 border rounded-sm ${
                    selectedCategory === category
                      ? "border-gold bg-gold/10 text-gold"
                      : "border-parchment/20 text-parchment/60 hover:border-parchment/40 hover:text-parchment"
                  }`}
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
            {filteredEntries.map((entry, i) => (
              <JournalCard key={entry.id} entry={entry} index={i} />
            ))}

            {filteredEntries.length === 0 && (
              <div className="text-center py-16">
                <p className="text-muted-foreground font-serif text-xl">
                  No stories found in this category yet.
                </p>
              </div>
            )}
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
    </>
  );
};

export default Library;
