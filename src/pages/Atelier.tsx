import { Navigation } from "@/components/layout/Navigation";
import { Footer } from "@/components/sections/Footer";
import { SEO } from "@/components/common/SEO";
import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Link, useParams, Navigate, useSearchParams } from "react-router-dom";
import { fragrances, fragranceFamilies, getFragrancesByFamily, getFragranceById, getBestsellers, getNewArrivals } from "@/data/fragrances";
import { useCart } from "@/contexts/CartContext";
import { useToast } from "@/hooks/use-toast";
import { SAMPLE_PRICE, SHIPPING_THRESHOLD_FREE } from "@/lib/constants";
import { Star, ShoppingBag, ArrowRight, Truck, RotateCcw, ShieldCheck, Heart, ChevronLeft } from "lucide-react";
import type { Fragrance, FragranceSize } from "@/types";

/* ==========================================
   PRODUCT CARD (shared grid card)
   ========================================== */
const ProductCard = ({ fragrance, index }: { fragrance: Fragrance; index: number }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(cardRef, { once: true, margin: "-40px" });
  const { addToCart } = useCart();
  const { toast } = useToast();

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(fragrance, "full-bottle");
    toast({ title: "Added to Cart", description: `${fragrance.name} added to your cart.` });
  };

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 25 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.06, duration: 0.45 }}
    >
      <Link to={`/atelier/${fragrance.id}`} className="group block">
        <div className="relative rounded-xl overflow-hidden bg-card border border-border hover:border-gold/30 hover:shadow-lg transition-all duration-300">
          <div className="relative aspect-[3/4] overflow-hidden">
            <img src={fragrance.image} alt={fragrance.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
            <div className="absolute top-3 left-3 flex flex-col gap-1.5">
              {fragrance.isBestseller && <span className="text-[10px] font-semibold uppercase tracking-wider bg-gold text-white px-2.5 py-0.5 rounded-full">Bestseller</span>}
              {fragrance.isNew && <span className="text-[10px] font-semibold uppercase tracking-wider bg-foreground text-background px-2.5 py-0.5 rounded-full">New</span>}
            </div>
            <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/60 to-transparent translate-y-full group-hover:translate-y-0 transition-transform duration-300">
              <button onClick={handleQuickAdd} className="w-full py-2.5 bg-white text-black text-sm font-medium rounded-lg hover:bg-gold hover:text-white transition-colors flex items-center justify-center gap-2">
                <ShoppingBag className="w-4 h-4" /> Add to Cart — ${fragrance.price}
              </button>
            </div>
          </div>
          <div className="p-4">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-[11px] text-muted-foreground uppercase tracking-wider">{fragrance.house}</span>
              <span className="text-muted-foreground/30">·</span>
              <span className="text-[11px] text-muted-foreground capitalize">{fragrance.family}</span>
            </div>
            <h3 className="font-serif text-base text-foreground group-hover:text-gold transition-colors">{fragrance.name}</h3>
            <div className="flex items-center justify-between mt-2.5">
              <div>
                <span className="text-sm font-semibold text-foreground">${fragrance.price}</span>
                <span className="text-xs text-muted-foreground ml-1.5">/ 50ml</span>
              </div>
              <div className="flex items-center gap-1">
                <Star className="w-3 h-3 fill-gold text-gold" />
                <span className="text-xs text-muted-foreground">{fragrance.rating} ({fragrance.reviewCount})</span>
              </div>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

/* ==========================================
   PRODUCT DETAIL PAGE
   ========================================== */
const NoteBar = ({ label, value, max = 14 }: { label: string; value: number; max?: number }) => (
  <div>
    <div className="flex justify-between mb-1.5">
      <span className="text-xs text-muted-foreground uppercase tracking-wider">{label}</span>
      <span className="text-xs font-medium text-foreground">{value}/{max}</span>
    </div>
    <div className="h-1.5 bg-muted rounded-full overflow-hidden">
      <motion.div
        className="h-full bg-gradient-to-r from-gold to-[hsl(var(--saffron))] rounded-full"
        initial={{ width: 0 }}
        animate={{ width: `${(value / max) * 100}%` }}
        transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
      />
    </div>
  </div>
);

const FragranceDetail = ({ fragrance }: { fragrance: Fragrance }) => {
  const { addToCart } = useCart();
  const { toast } = useToast();
  const [selectedSize, setSelectedSize] = useState<FragranceSize>(fragrance.sizes[1] || fragrance.sizes[0]);
  const [isWishlisted, setIsWishlisted] = useState(false);

  const relatedFragrances = fragrances
    .filter((f) => f.id !== fragrance.id && f.family === fragrance.family)
    .slice(0, 4);

  const handleAddToCart = () => {
    addToCart(fragrance, "full-bottle");
    toast({ title: "Added to Cart", description: `${fragrance.name} (${selectedSize.ml}ml) added to your cart.` });
  };

  const handleAddSample = () => {
    addToCart(fragrance, "sample");
    toast({ title: "Sample Added", description: `${fragrance.name} sample added to your cart.` });
  };

  return (
    <>
      <SEO
        title={`${fragrance.name} by ${fragrance.house}`}
        description={fragrance.description}
        keywords={`${fragrance.name}, ${fragrance.house}, ${fragrance.family} fragrance, luxury perfume`}
      />
      <main className="min-h-screen bg-background">
        <Navigation />

        <section className="pt-[120px] pb-16 px-6">
          <div className="max-w-7xl mx-auto">
            {/* Breadcrumb */}
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mb-8">
              <Link to="/atelier" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-gold transition-colors">
                <ChevronLeft className="w-4 h-4" /> Back to All Fragrances
              </Link>
            </motion.div>

            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
              {/* Left: Image */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="sticky top-[120px] self-start"
              >
                <div className="aspect-[3/4] rounded-2xl overflow-hidden bg-muted">
                  <img src={fragrance.image} alt={`${fragrance.name} by ${fragrance.house}`} className="w-full h-full object-cover" />
                </div>
              </motion.div>

              {/* Right: Details */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              >
                {/* Badges */}
                <div className="flex gap-2 mb-4">
                  {fragrance.isBestseller && <span className="text-[10px] font-semibold uppercase tracking-wider bg-gold text-white px-3 py-1 rounded-full">Bestseller</span>}
                  {fragrance.isNew && <span className="text-[10px] font-semibold uppercase tracking-wider bg-foreground text-background px-3 py-1 rounded-full">New Arrival</span>}
                  <span className="text-[10px] font-semibold uppercase tracking-wider border border-border text-muted-foreground px-3 py-1 rounded-full">{fragrance.family}</span>
                </div>

                <p className="text-sm text-muted-foreground uppercase tracking-wider mb-1">{fragrance.house}</p>
                <h1 className="font-serif text-display text-foreground mb-3">{fragrance.name}</h1>

                {/* Rating */}
                <div className="flex items-center gap-2 mb-5">
                  <div className="flex gap-0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className={`w-4 h-4 ${i < Math.round(fragrance.rating) ? "fill-gold text-gold" : "text-muted"}`} />
                    ))}
                  </div>
                  <span className="text-sm text-muted-foreground">{fragrance.rating} ({fragrance.reviewCount} reviews)</span>
                </div>

                <p className="text-body-lg text-muted-foreground mb-8 leading-relaxed">{fragrance.description}</p>

                {/* Size Selector */}
                <div className="mb-6">
                  <p className="text-sm font-medium text-foreground mb-3">Select Size</p>
                  <div className="flex gap-3">
                    {fragrance.sizes.map((size) => (
                      <button
                        key={size.ml}
                        onClick={() => setSelectedSize(size)}
                        className={`flex-1 py-3 px-4 rounded-lg border text-center transition-all duration-200 ${
                          selectedSize.ml === size.ml
                            ? "border-gold bg-gold/10 ring-1 ring-gold/30"
                            : "border-border hover:border-foreground/30"
                        }`}
                      >
                        <p className="text-sm font-medium text-foreground">{size.ml}ml</p>
                        <p className="text-xs text-muted-foreground">{size.label}</p>
                        <p className="text-sm font-semibold text-foreground mt-1">${size.price}</p>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-3 mb-4">
                  <button onClick={handleAddToCart} className="btn-gold flex-1 flex items-center justify-center gap-2">
                    <ShoppingBag className="w-4 h-4" /> Add to Cart — ${selectedSize.price}
                  </button>
                  <button
                    onClick={() => { setIsWishlisted(!isWishlisted); toast({ title: isWishlisted ? "Removed from Wishlist" : "Added to Wishlist" }); }}
                    className={`p-3.5 rounded-md border transition-colors ${isWishlisted ? "border-gold bg-gold/10 text-gold" : "border-border hover:border-gold text-muted-foreground"}`}
                    aria-label="Add to wishlist"
                  >
                    <Heart className={`w-5 h-5 ${isWishlisted ? "fill-gold" : ""}`} />
                  </button>
                </div>

                <button onClick={handleAddSample} className="btn-bloom w-full mb-6">
                  Try a Sample — ${SAMPLE_PRICE}
                </button>

                {/* Trust Signals */}
                <div className="grid grid-cols-3 gap-4 py-5 border-t border-b border-border mb-8">
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Truck className="w-4 h-4 text-gold shrink-0" /> Free shipping over ${SHIPPING_THRESHOLD_FREE}
                  </div>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <RotateCcw className="w-4 h-4 text-gold shrink-0" /> 30-day returns
                  </div>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <ShieldCheck className="w-4 h-4 text-gold shrink-0" /> 100% authentic
                  </div>
                </div>

                {/* Note Pyramid */}
                <div className="mb-8 p-6 bg-muted/50 rounded-xl">
                  <h3 className="text-sm font-medium text-foreground uppercase tracking-wider mb-5">Fragrance Notes</h3>
                  <div className="space-y-4">
                    {[
                      { label: "Top Notes", notes: fragrance.notes.top, desc: "First impression (0-30 min)" },
                      { label: "Heart Notes", notes: fragrance.notes.heart, desc: "The core (30 min - 4 hrs)" },
                      { label: "Base Notes", notes: fragrance.notes.base, desc: "The lasting trail (4+ hrs)" },
                    ].map((layer) => (
                      <div key={layer.label}>
                        <div className="flex items-baseline justify-between mb-2">
                          <p className="text-xs font-medium text-foreground uppercase tracking-wider">{layer.label}</p>
                          <p className="text-[10px] text-muted-foreground">{layer.desc}</p>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {layer.notes.map((note) => (
                            <span key={note} className="px-3 py-1 text-xs border border-border text-foreground/70 rounded-full bg-background">
                              {note}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Performance */}
                <div className="space-y-4">
                  <NoteBar label="Projection" value={fragrance.sillage} max={10} />
                  <NoteBar label="Longevity (hours)" value={fragrance.longevity} max={14} />
                </div>
              </motion.div>
            </div>

            {/* Related Products */}
            {relatedFragrances.length > 0 && (
              <div className="mt-24">
                <div className="flex items-end justify-between mb-8">
                  <div>
                    <p className="text-xs font-medium text-gold uppercase tracking-widest mb-2">You May Also Like</p>
                    <h2 className="font-serif text-heading text-foreground">More {fragrance.family} Fragrances</h2>
                  </div>
                  <Link to={`/atelier?family=${fragrance.family.toLowerCase()}`} className="hidden sm:inline-flex items-center gap-2 text-sm text-gold hover:underline">
                    View All <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
                  {relatedFragrances.map((f, i) => (
                    <ProductCard key={f.id} fragrance={f} index={i} />
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>

        <Footer />
      </main>
    </>
  );
};

/* ==========================================
   COLLECTION LISTING PAGE
   ========================================== */
const Atelier = () => {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const [selectedFamily, setSelectedFamily] = useState("All");
  const [sortBy, setSortBy] = useState("featured");

  if (id) {
    const fragrance = getFragranceById(id);
    if (!fragrance) return <Navigate to="/atelier" replace />;
    return <FragranceDetail fragrance={fragrance} />;
  }

  const filterParam = searchParams.get("filter");
  const familyParam = searchParams.get("family");

  let displayFragrances: Fragrance[];
  let pageTitle = "Our Collection";
  let pageSubtitle = "Browse our hand-picked collection of luxury fragrances. Each one tested and approved by our team.";

  if (filterParam === "bestsellers") {
    displayFragrances = getBestsellers();
    pageTitle = "Bestsellers";
    pageSubtitle = "Our most popular fragrances — loved by our customers and recommended by our team.";
  } else if (filterParam === "new") {
    displayFragrances = getNewArrivals();
    pageTitle = "New Arrivals";
    pageSubtitle = "The latest additions to our collection. Fresh picks, just arrived.";
  } else if (familyParam) {
    const family = fragranceFamilies.find(f => f.toLowerCase() === familyParam.toLowerCase()) || "All";
    displayFragrances = getFragrancesByFamily(family);
    pageTitle = family === "All" ? "Our Collection" : `${family} Fragrances`;
    pageSubtitle = `Explore our ${family.toLowerCase()} fragrance collection.`;
  } else {
    displayFragrances = selectedFamily === "All" ? fragrances : getFragrancesByFamily(selectedFamily);
  }

  if (sortBy === "price-low") {
    displayFragrances = [...displayFragrances].sort((a, b) => a.price - b.price);
  } else if (sortBy === "price-high") {
    displayFragrances = [...displayFragrances].sort((a, b) => b.price - a.price);
  } else if (sortBy === "rating") {
    displayFragrances = [...displayFragrances].sort((a, b) => b.rating - a.rating);
  }

  return (
    <>
      <SEO
        title={`${pageTitle} — Fragrances`}
        description={pageSubtitle}
        keywords="luxury perfume, buy perfume, niche fragrance, oriental perfume, floral perfume"
      />
      <main className="min-h-screen bg-background">
        <Navigation />

        {/* Hero */}
        <section className="pt-[120px] pb-8 px-6">
          <div className="max-w-7xl mx-auto text-center">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="font-serif text-display-lg text-foreground mb-4"
            >
              {pageTitle}
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-muted-foreground max-w-xl mx-auto"
            >
              {pageSubtitle}
            </motion.p>
          </div>
        </section>

        {/* Filters Bar */}
        {!filterParam && !familyParam && (
          <section className="px-6 pb-6">
            <div className="max-w-7xl mx-auto">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="flex flex-col sm:flex-row items-center justify-between gap-4"
              >
                <div className="flex flex-wrap justify-center gap-2">
                  {fragranceFamilies.map((family) => (
                    <button
                      key={family}
                      onClick={() => setSelectedFamily(family)}
                      className={`px-4 py-2 text-sm rounded-full border transition-all duration-200 ${
                        selectedFamily === family
                          ? "border-gold bg-gold/10 text-gold font-medium"
                          : "border-border text-muted-foreground hover:border-foreground/30 hover:text-foreground"
                      }`}
                    >
                      {family}
                    </button>
                  ))}
                </div>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="text-sm border border-border rounded-lg px-3 py-2 bg-background text-foreground"
                >
                  <option value="featured">Sort: Featured</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating">Highest Rated</option>
                </select>
              </motion.div>
            </div>
          </section>
        )}

        {/* Results Count */}
        <section className="px-6 pb-4">
          <div className="max-w-7xl mx-auto">
            <p className="text-sm text-muted-foreground">{displayFragrances.length} fragrance{displayFragrances.length !== 1 ? "s" : ""}</p>
          </div>
        </section>

        {/* Grid */}
        <section className="px-6 pb-20">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-6">
              {displayFragrances.map((fragrance, i) => (
                <ProductCard key={fragrance.id} fragrance={fragrance} index={i} />
              ))}
            </div>
          </div>
        </section>

        <Footer />
      </main>
    </>
  );
};

export default Atelier;
