import { Navigation } from "@/components/layout/Navigation";
import { Footer } from "@/components/sections/Footer";
import { SEO } from "@/components/common/SEO";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { useCart } from "@/contexts/CartContext";
import { useToast } from "@/hooks/use-toast";
import { SAMPLE_PRICE, SHIPPING_THRESHOLD_FREE, STANDARD_SHIPPING } from "@/lib/constants";
import { Trash2, Plus, Minus } from "lucide-react";

const Cart = () => {
  const { items, removeFromCart, updateQuantity, cartTotal, itemCount, clearCart } = useCart();
  const { toast } = useToast();

  if (items.length === 0) {
    return (
      <>
        <SEO 
          title="Shopping Cart"
          description="Your fragrance cart"
        />
        <main className="min-h-screen bg-ink">
          <div className="vignette" />
          <Navigation />
          
          {/* Empty State */}
          <section className="pt-40 pb-32 px-6">
            <div className="max-w-2xl mx-auto text-center">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="border border-parchment/10 rounded-sm p-16"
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
                
                <h1 className="font-serif text-3xl text-parchment mb-4">
                  Your Cart is Empty
                </h1>
                
                <p className="text-muted-foreground mb-8">
                  Begin your olfactory journey. Discover fragrances that speak to memory.
                </p>
                
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link to="/atelier" className="btn-gold">
                    Explore Collection
                  </Link>
                  <Link to="/ritual" className="btn-bloom">
                    Try Sample Set
                  </Link>
                </div>
              </motion.div>
            </div>
          </section>
          
          <Footer />
        </main>
      </>
    );
  }

  return (
    <>
      <SEO 
        title="Shopping Cart"
        description={`You have ${itemCount} item${itemCount !== 1 ? 's' : ''} in your cart`}
      />
      <main className="min-h-screen bg-ink">
        <div className="vignette" />
        <Navigation />
        
        {/* Hero */}
        <section className="pt-40 pb-12 px-6">
          <div className="max-w-7xl mx-auto">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="font-serif text-display text-parchment mb-2"
            >
              Your Cart
            </motion.h1>
            <p className="text-muted-foreground">
              {itemCount} item{itemCount !== 1 ? 's' : ''}
            </p>
          </div>
        </section>

        {/* Cart Items */}
        <section className="px-6 pb-32">
          <div className="max-w-7xl mx-auto grid lg:grid-cols-3 gap-12">
            {/* Items List */}
            <div className="lg:col-span-2 space-y-6">
              {items.map((item, index) => (
                <motion.div
                  key={`${item.fragrance.id}-${item.type}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-ink-light border border-parchment/10 rounded-sm p-6"
                >
                  <div className="flex gap-6">
                    {/* Image */}
                    <div className="w-24 h-24 flex-shrink-0 overflow-hidden rounded-sm">
                      <img
                        src={item.fragrance.image}
                        alt={item.fragrance.name}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    {/* Details */}
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h3 className="font-serif text-lg text-parchment">
                            {item.fragrance.name}
                          </h3>
                          <p className="text-sm text-muted-foreground">
                            {item.fragrance.house}
                          </p>
                          <p className="text-xs text-gold/80 uppercase mt-1">
                            {item.type === 'sample' ? '2ml Sample' : '50ml Full Bottle'}
                          </p>
                        </div>
                        <button
                          onClick={() => removeFromCart(item.fragrance.id, item.type)}
                          className="text-burgundy-light hover:text-burgundy transition-colors"
                          aria-label="Remove from cart"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>

                      {/* Quantity & Price */}
                      <div className="flex items-center justify-between mt-4">
                        <div className="flex items-center gap-3 border border-parchment/10 rounded-sm">
                          <button
                            onClick={() => updateQuantity(item.fragrance.id, item.type, item.quantity - 1)}
                            className="p-2 hover:bg-parchment/5 transition-colors"
                            aria-label="Decrease quantity"
                          >
                            <Minus className="w-4 h-4 text-parchment" />
                          </button>
                          <span className="text-parchment font-sans w-8 text-center">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.fragrance.id, item.type, item.quantity + 1)}
                            className="p-2 hover:bg-parchment/5 transition-colors"
                            aria-label="Increase quantity"
                          >
                            <Plus className="w-4 h-4 text-parchment" />
                          </button>
                        </div>

                        <p className="font-sans text-lg text-parchment">
                          ${item.type === 'sample' ? SAMPLE_PRICE * item.quantity : item.fragrance.price * item.quantity}
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}

              {/* Clear Cart */}
              <button
                onClick={clearCart}
                className="text-sm text-burgundy-light hover:text-burgundy transition-colors"
              >
                Clear Cart
              </button>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-ink-light border border-parchment/10 rounded-sm p-8 sticky top-32"
              >
                <h2 className="font-serif text-2xl text-parchment mb-6">
                  Order Summary
                </h2>

                <div className="space-y-4 mb-6 pb-6 border-b border-parchment/10">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span className="text-parchment">${cartTotal}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Shipping</span>
                    <span className="text-parchment">
                      {cartTotal >= SHIPPING_THRESHOLD_FREE ? 'FREE' : `$${STANDARD_SHIPPING}`}
                    </span>
                  </div>
                </div>

                <div className="flex justify-between mb-8">
                  <span className="font-serif text-xl text-parchment">Total</span>
                  <span className="font-serif text-xl text-gold">
                    ${cartTotal >= SHIPPING_THRESHOLD_FREE ? cartTotal : cartTotal + STANDARD_SHIPPING}
                  </span>
                </div>

                <button
                  onClick={() => toast({ title: "Checkout Coming Soon", description: "Our secure checkout experience is being crafted. Stay tuned." })}
                  className="btn-gold w-full mb-4"
                >
                  Proceed to Checkout
                </button>
                
                <Link to="/atelier" className="btn-bloom w-full block text-center">
                  Continue Shopping
                </Link>

                {/* Free Shipping Notice */}
                {cartTotal < SHIPPING_THRESHOLD_FREE && (
                  <p className="text-xs text-muted-foreground text-center mt-4">
                    Add ${SHIPPING_THRESHOLD_FREE - cartTotal} more for free shipping
                  </p>
                )}
              </motion.div>
            </div>
          </div>
        </section>
        
        <Footer />
      </main>
    </>
  );
};

export default Cart;
