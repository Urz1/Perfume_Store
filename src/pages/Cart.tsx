import { Navigation } from "@/components/layout/Navigation";
import { Footer } from "@/components/sections/Footer";
import { SEO } from "@/components/common/SEO";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { useCart } from "@/contexts/CartContext";
import { useToast } from "@/hooks/use-toast";
import { SAMPLE_PRICE, SHIPPING_THRESHOLD_FREE, STANDARD_SHIPPING } from "@/lib/constants";
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight, Truck, ShieldCheck, RotateCcw } from "lucide-react";

const Cart = () => {
  const { items, removeFromCart, updateQuantity, cartTotal, itemCount, clearCart } = useCart();
  const { toast } = useToast();

  if (items.length === 0) {
    return (
      <>
        <SEO title="Shopping Cart" description="Your fragrance cart" />
        <main className="min-h-screen bg-background">
          <Navigation />
          <section className="pt-[120px] pb-20 px-6">
            <div className="max-w-lg mx-auto text-center">
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-card border border-border rounded-2xl p-12">
                <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-muted flex items-center justify-center">
                  <ShoppingBag className="w-8 h-8 text-muted-foreground" />
                </div>
                <h1 className="font-serif text-2xl text-foreground mb-3">Your Cart is Empty</h1>
                <p className="text-muted-foreground mb-8">Browse our collection to find something you'll love.</p>
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <Link to="/atelier" className="btn-gold inline-flex items-center gap-2">Shop Fragrances <ArrowRight className="w-4 h-4" /></Link>
                  <Link to="/ritual" className="btn-bloom">Try Sample Set</Link>
                </div>
              </motion.div>
            </div>
          </section>
          <Footer />
        </main>
      </>
    );
  }

  const shippingCost = cartTotal >= SHIPPING_THRESHOLD_FREE ? 0 : STANDARD_SHIPPING;

  return (
    <>
      <SEO title="Shopping Cart" description={`You have ${itemCount} item${itemCount !== 1 ? "s" : ""} in your cart`} />
      <main className="min-h-screen bg-background">
        <Navigation />

        <section className="pt-[120px] pb-20 px-6">
          <div className="max-w-7xl mx-auto">
            <motion.h1 initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} className="font-serif text-display text-foreground mb-1">
              Your Cart
            </motion.h1>
            <p className="text-muted-foreground mb-10">{itemCount} item{itemCount !== 1 ? "s" : ""}</p>

            <div className="grid lg:grid-cols-3 gap-10">
              {/* Items */}
              <div className="lg:col-span-2 space-y-4">
                {items.map((item, index) => (
                  <motion.div
                    key={`${item.fragrance.id}-${item.type}`}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.06 }}
                    className="bg-card border border-border rounded-xl p-5"
                  >
                    <div className="flex gap-5">
                      <Link to={`/atelier/${item.fragrance.id}`} className="w-20 h-20 shrink-0 rounded-lg overflow-hidden">
                        <img src={item.fragrance.image} alt={item.fragrance.name} className="w-full h-full object-cover" />
                      </Link>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <Link to={`/atelier/${item.fragrance.id}`} className="font-serif text-base text-foreground hover:text-gold transition-colors">
                              {item.fragrance.name}
                            </Link>
                            <p className="text-xs text-muted-foreground">{item.fragrance.house}</p>
                            <p className="text-xs text-gold mt-0.5 uppercase">{item.type === "sample" ? "2ml Sample" : "50ml Full Bottle"}</p>
                          </div>
                          <button onClick={() => removeFromCart(item.fragrance.id, item.type)} className="text-muted-foreground hover:text-red-500 transition-colors p-1" aria-label="Remove">
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                        <div className="flex items-center justify-between mt-3">
                          <div className="flex items-center gap-0 border border-border rounded-lg overflow-hidden">
                            <button onClick={() => updateQuantity(item.fragrance.id, item.type, item.quantity - 1)} className="p-2 hover:bg-muted transition-colors" aria-label="Decrease">
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="w-8 text-center text-sm font-medium">{item.quantity}</span>
                            <button onClick={() => updateQuantity(item.fragrance.id, item.type, item.quantity + 1)} className="p-2 hover:bg-muted transition-colors" aria-label="Increase">
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>
                          <p className="text-base font-semibold text-foreground">
                            ${item.type === "sample" ? SAMPLE_PRICE * item.quantity : item.fragrance.price * item.quantity}
                          </p>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
                <button onClick={clearCart} className="text-xs text-muted-foreground hover:text-red-500 transition-colors">
                  Clear Cart
                </button>
              </div>

              {/* Order Summary */}
              <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="lg:col-span-1">
                <div className="bg-card border border-border rounded-xl p-6 sticky top-[120px]">
                  <h2 className="font-serif text-xl text-foreground mb-5">Order Summary</h2>
                  <div className="space-y-3 mb-5 pb-5 border-b border-border">
                    <div className="flex justify-between text-sm"><span className="text-muted-foreground">Subtotal</span><span className="text-foreground">${cartTotal}</span></div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Shipping</span>
                      <span className={shippingCost === 0 ? "text-green-600 font-medium" : "text-foreground"}>{shippingCost === 0 ? "FREE" : `$${shippingCost}`}</span>
                    </div>
                  </div>
                  <div className="flex justify-between mb-6">
                    <span className="font-serif text-lg text-foreground">Total</span>
                    <span className="font-serif text-lg text-foreground font-semibold">${cartTotal + shippingCost}</span>
                  </div>
                  <button
                    onClick={() => toast({ title: "Checkout Coming Soon", description: "Our secure checkout is being built. Stay tuned!" })}
                    className="btn-gold w-full mb-3 flex items-center justify-center gap-2"
                  >
                    Proceed to Checkout <ArrowRight className="w-4 h-4" />
                  </button>
                  <Link to="/atelier" className="btn-bloom w-full block text-center">Continue Shopping</Link>

                  {cartTotal < SHIPPING_THRESHOLD_FREE && (
                    <p className="text-xs text-muted-foreground text-center mt-4">Add ${SHIPPING_THRESHOLD_FREE - cartTotal} more for free shipping</p>
                  )}

                  <div className="mt-6 pt-5 border-t border-border space-y-3">
                    <div className="flex items-center gap-2 text-xs text-muted-foreground"><Truck className="w-4 h-4 text-gold shrink-0" />Free shipping over ${SHIPPING_THRESHOLD_FREE}</div>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground"><RotateCcw className="w-4 h-4 text-gold shrink-0" />30-day returns</div>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground"><ShieldCheck className="w-4 h-4 text-gold shrink-0" />100% authentic products</div>
                  </div>
                </div>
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
