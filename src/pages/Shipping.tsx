import { Navigation } from "@/components/layout/Navigation";
import { Footer } from "@/components/sections/Footer";
import { motion } from "framer-motion";

const shippingOptions = [
  {
    title: "Standard Shipping",
    time: "5-7 business days",
    price: "Free over $150",
    details: "Secure packaging with temperature-controlled transit during extreme weather.",
  },
  {
    title: "Express Shipping",
    time: "2-3 business days",
    price: "$15",
    details: "Priority handling with signature confirmation included.",
  },
  {
    title: "Overnight",
    time: "Next business day",
    price: "$35",
    details: "Available for orders placed before 2pm EST. Signature required.",
  },
];

const Shipping = () => {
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
            Delivery
          </motion.p>
          
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-serif text-display-lg text-parchment mb-6"
          >
            Shipping Information
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-sans text-body-lg text-muted-foreground max-w-2xl mx-auto"
          >
            Every package is wrapped with the same care as our fragrances — secured in 
            handwoven Ethiopian cotton, discreet, and designed to arrive in perfect condition.
          </motion.p>
        </div>
      </section>

      {/* Shipping Options */}
      <section className="px-6 pb-20">
        <div className="max-w-4xl mx-auto">
          <div className="grid gap-6">
            {shippingOptions.map((option, i) => (
              <motion.div
                key={option.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + i * 0.1, duration: 0.6 }}
                className="p-6 border border-parchment/10 rounded-sm flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <div>
                  <h3 className="font-serif text-xl text-parchment mb-1">{option.title}</h3>
                  <p className="text-sm text-muted-foreground">{option.details}</p>
                </div>
                <div className="text-right">
                  <p className="font-serif text-lg text-gold">{option.price}</p>
                  <p className="text-sm text-muted-foreground">{option.time}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Info */}
      <section className="px-6 pb-32">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="grid md:grid-cols-2 gap-8"
          >
            <div className="p-6 border border-parchment/10 rounded-sm">
              <h3 className="font-serif text-lg text-gold mb-4">International Shipping</h3>
              <p className="text-sm text-muted-foreground">
                We ship to over 40 countries. International orders may be subject 
                to customs duties and taxes, which are the responsibility of the recipient. 
                Delivery times vary by destination.
              </p>
            </div>
            
            <div className="p-6 border border-parchment/10 rounded-sm">
              <h3 className="font-serif text-lg text-gold mb-4">Packaging Promise</h3>
              <p className="text-sm text-muted-foreground">
                All bottles are individually wrapped in handwoven Ethiopian cotton, 
                cushioned in custom inserts, and sealed in our signature boxes. 
                Outer packaging is always discreet with no product descriptions visible.
              </p>
            </div>
            
            <div className="p-6 border border-parchment/10 rounded-sm">
              <h3 className="font-serif text-lg text-gold mb-4">Track Your Order</h3>
              <p className="text-sm text-muted-foreground">
                Tracking information is emailed within 24 hours of shipment. 
                You can also track your order by signing into your account 
                or contacting our support team.
              </p>
            </div>
            
            <div className="p-6 border border-parchment/10 rounded-sm">
              <h3 className="font-serif text-lg text-gold mb-4">Extreme Weather</h3>
              <p className="text-sm text-muted-foreground">
                During heat waves or cold snaps, we may delay shipment to protect 
                your fragrances. You'll be notified if this affects your order.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default Shipping;
