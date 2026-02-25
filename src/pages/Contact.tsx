import { Navigation } from "@/components/layout/Navigation";
import { Footer } from "@/components/sections/Footer";
import { SEO } from "@/components/common/SEO";
import { motion } from "framer-motion";
import { useRef, useState } from "react";
import { useToast } from "@/hooks/use-toast";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      toast({
        title: "Missing Fields",
        description: "Please fill in your name, email, and message.",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      toast({
        title: "Message Sent",
        description: "Thank you for reaching out. We'll respond within 24 hours.",
      });
      setFormData({ name: "", email: "", subject: "", message: "" });
    }, 1000);
  };

  const scrollToForm = () => {
    formRef.current?.scrollIntoView({ behavior: "smooth" });
    setTimeout(() => {
      const nameInput = formRef.current?.querySelector<HTMLInputElement>("#name");
      nameInput?.focus();
    }, 500);
  };

  return (
    <>
      <SEO
        title="Contact - Get in Touch"
        description="Questions about a fragrance? Need help with an order? Our team is here to assist."
      />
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
              Reach Us
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="font-serif text-display-lg text-parchment mb-6"
            >
              Contact
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="font-sans text-body-lg text-muted-foreground max-w-2xl mx-auto"
            >
              Questions about a fragrance? Need help with an order?
              Our team is here to assist with anything.
            </motion.p>
          </div>
        </section>

        {/* Contact Form & Info */}
        <section className="px-6 pb-32">
          <div className="max-w-5xl mx-auto">
            <div className="grid md:grid-cols-2 gap-16">
              {/* Form */}
              <motion.form
                ref={formRef}
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                onSubmit={handleSubmit}
                className="space-y-6"
              >
                <div>
                  <label htmlFor="name" className="block text-sm text-parchment mb-2">Name *</label>
                  <input
                    type="text"
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-ink-light border border-parchment/10 px-4 py-3 text-parchment placeholder:text-muted-foreground focus:outline-none focus:border-gold/50 transition-colors rounded-sm"
                    placeholder="Your name"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm text-parchment mb-2">Email *</label>
                  <input
                    type="email"
                    id="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-ink-light border border-parchment/10 px-4 py-3 text-parchment placeholder:text-muted-foreground focus:outline-none focus:border-gold/50 transition-colors rounded-sm"
                    placeholder="your@email.com"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm text-parchment mb-2">Subject</label>
                  <select
                    id="subject"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full bg-ink-light border border-parchment/10 px-4 py-3 text-parchment focus:outline-none focus:border-gold/50 transition-colors rounded-sm"
                  >
                    <option value="">Select a topic</option>
                    <option value="order">Order Inquiry</option>
                    <option value="fragrance">Fragrance Consultation</option>
                    <option value="gift">Gift Services</option>
                    <option value="returns">Returns & Refills</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm text-parchment mb-2">Message *</label>
                  <textarea
                    id="message"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    rows={6}
                    className="w-full bg-ink-light border border-parchment/10 px-4 py-3 text-parchment placeholder:text-muted-foreground focus:outline-none focus:border-gold/50 transition-colors rounded-sm resize-none"
                    placeholder="How can we help?"
                    required
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`btn-bloom w-full ${isSubmitting ? "opacity-50 cursor-not-allowed" : ""}`}
                >
                  {isSubmitting ? "Sending..." : "Send Message"}
                </button>
              </motion.form>

              {/* Info */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="space-y-8"
              >
                <div className="p-6 border border-parchment/10 rounded-sm">
                  <h3 className="font-serif text-lg text-gold mb-4">Response Time</h3>
                  <p className="text-sm text-muted-foreground">
                    We typically respond within 24 hours during business days.
                    For urgent order issues, please include your order number.
                  </p>
                </div>

                <div className="p-6 border border-parchment/10 rounded-sm">
                  <h3 className="font-serif text-lg text-gold mb-4">Consultation Booking</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    For personalized fragrance consultations, we offer both virtual
                    and in-person appointments at our atelier in Addis Ababa.
                  </p>
                  <button onClick={scrollToForm} className="btn-gold text-sm">
                    Book a Consultation
                  </button>
                </div>

                <div className="p-6 border border-parchment/10 rounded-sm">
                  <h3 className="font-serif text-lg text-gold mb-4">Visit Us</h3>
                  <p className="text-sm text-muted-foreground">
                    The Atelier<br />
                    Bole Road, Atlas Area<br />
                    Addis Ababa<br />
                    Ethiopia
                  </p>
                  <p className="text-sm text-muted-foreground mt-4">
                    <span className="text-parchment">Hours:</span><br />
                    Mon–Sat: 9am–7pm<br />
                    Sun: By appointment
                  </p>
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

export default Contact;
