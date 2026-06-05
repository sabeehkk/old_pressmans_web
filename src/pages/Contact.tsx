import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, Phone, Mail, Send, Facebook, Instagram, Linkedin, CheckCircle } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { StickyHeader } from "@/components/StickyHeader";
import { Footer } from "@/components/Footer";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import headerBg from "@/assets/background_images/Header 7.webp";

const Contact = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    mobile: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setFormData({ fullName: "", mobile: "", email: "", subject: "", message: "" });
    setIsSubmitting(false);
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 4000);
  };

  return (
    <div className="min-h-screen bg-cream">
      <PageHeader variant="dark" />
      <StickyHeader />

      {/* Success Notification */}
      <AnimatePresence>
        {showSuccess && (
          <motion.div
            initial={{ opacity: 0, y: -40, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -40, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className="fixed top-6 left-1/2 -translate-x-1/2 z-[100] bg-primary text-primary-foreground px-8 py-4 rounded-2xl shadow-2xl flex items-center gap-3"
          >
            <CheckCircle className="w-6 h-6" />
            <div>
              <p className="font-semibold text-base">Message Sent!</p>
              <p className="text-sm opacity-90">We'll get back to you soon.</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Banner */}
      <section className="relative h-48 md:h-56">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${headerBg})` }}
        >
          <div className="absolute inset-0 bg-primary/50" />
        </div>
        <div className="relative z-10 flex flex-col items-center justify-center h-full pt-16">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-display text-3xl md:text-5xl text-white font-bold italic"
          >
            Let's Connect
          </motion.h1>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="flex items-center gap-2 mt-3 text-white/80 text-sm"
          >
            <a href="/" className="hover:text-white transition-colors">Home</a>
            <span>/</span>
            <span className="text-white">Contact Us</span>
          </motion.div>
        </div>
        {/* Curved divider */}
        <div className="absolute bottom-0 left-0 right-0 overflow-hidden">
          <svg viewBox="0 0 1440 60" className="w-full h-8 md:h-12" preserveAspectRatio="none">
            <path d="M0,60 L0,30 Q720,0 1440,30 L1440,60 Z" className="fill-cream" />
          </svg>
        </div>
      </section>

      {/* Main Content */}
      <section className="relative -mt-2 pb-16">
        <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr_1fr] gap-8 lg:gap-10 items-start">

            {/* Left - Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-col items-center text-center pt-4 lg:pt-8"
            >
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
                className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4"
              >
                <MapPin className="w-8 h-8 text-primary" strokeWidth={1.5} />
              </motion.div>
              <h2 className="font-display text-2xl text-primary italic mb-6">Contacts</h2>
              <div className="space-y-4 text-sm text-muted-foreground">
                <div>
                  <p className="font-semibold text-foreground">Open hrs:</p>
                  <p>08:00 AM – 10:00 PM</p>
                </div>
                <div>
                  <p className="font-semibold text-foreground">ESCA Restaurants DMCC</p>
                  <p>P.O.Box 31741, Dubai – UAE</p>
                </div>
                <div className="flex items-center justify-center gap-2">
                  <Phone className="w-4 h-4 text-primary" />
                  <p>+971 4 123 4567</p>
                </div>
                <div className="flex items-center justify-center gap-2">
                  <Mail className="w-4 h-4 text-primary" />
                  <p>info@pressmans.com</p>
                </div>
              </div>
            </motion.div>

            {/* Center - Form Card */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <div className="bg-white rounded-3xl shadow-xl p-8 md:p-10 border border-border/50 -mt-16 relative z-20">
                <h2 className="font-display text-3xl md:text-4xl text-primary text-center mb-8 italic">
                  Contact Us
                </h2>

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Input
                      name="fullName"
                      placeholder="Full Name*"
                      value={formData.fullName}
                      onChange={handleChange}
                      required
                      className="h-12 border-border focus:border-primary bg-background placeholder:text-muted-foreground/60 rounded-lg"
                    />
                    <Input
                      name="mobile"
                      type="tel"
                      placeholder="Mobile*"
                      value={formData.mobile}
                      onChange={handleChange}
                      required
                      className="h-12 border-border focus:border-primary bg-background placeholder:text-muted-foreground/60 rounded-lg"
                    />
                  </div>

                  <Input
                    name="email"
                    type="email"
                    placeholder="Email*"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="h-12 border-border focus:border-primary bg-background placeholder:text-muted-foreground/60 rounded-lg"
                  />

                  <Input
                    name="subject"
                    placeholder="Subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className="h-12 border-border focus:border-primary bg-background placeholder:text-muted-foreground/60 rounded-lg"
                  />

                  <Textarea
                    name="message"
                    placeholder="Message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={5}
                    className="border-border focus:border-primary bg-background placeholder:text-muted-foreground/60 resize-none rounded-lg"
                  />

                  <div className="flex justify-center pt-2">
                    <Button
                      type="submit"
                      disabled={isSubmitting}
                      className="h-12 px-12 rounded-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold text-base shadow-lg hover:shadow-xl transition-all duration-300 min-w-[200px]"
                    >
                      {isSubmitting ? (
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                          className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
                        />
                      ) : (
                        <>
                          Submit
                          <Send className="w-4 h-4 ml-2" />
                        </>
                      )}
                    </Button>
                  </div>
                </form>
              </div>
            </motion.div>

            {/* Right - Follow Us */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-col items-center text-center pt-4 lg:pt-8"
            >
              <motion.div
                animate={{ rotate: [-5, 5, -5] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4"
              >
                <span className="text-3xl">🍽️</span>
              </motion.div>
              <h2 className="font-display text-2xl text-primary italic mb-6">Follow Us</h2>
              <div className="flex items-center gap-4">
                {[
                  { icon: Facebook, href: "https://www.facebook.com/Pressmansme", label: "Facebook" },
                  { icon: Instagram, href: "https://www.instagram.com/pressmansme", label: "Instagram" },
                  { icon: Linkedin, href: "https://www.linkedin.com/company/pressman-s/posts/?feedView=all", label: "LinkedIn" },
                ].map((social) => (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    whileHover={{ scale: 1.15, y: -3 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-primary-foreground shadow-md hover:shadow-lg transition-shadow"
                    aria-label={social.label}
                  >
                    <social.icon className="w-5 h-5" />
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Contact;
