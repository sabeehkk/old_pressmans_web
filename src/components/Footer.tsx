import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Facebook, Twitter, Instagram, Dribbble, Mail, Phone, MapPin, ArrowUp ,Linkedin} from "lucide-react";
import { useState } from "react";
import { useRegion } from "@/contexts/RegionContext";

const usefulLinks = [
  { name: "Home", href: "/" },
  { name: "About us", href: "/about" },
  { name: "Menu", href: "/menu" },
  { name: "Location", href: "/location" },
  { name: "Careers", href: "/careers" },
  { name: "Franchising", href: "/franchising" },
  { name: "Contact Us", href: "/contact" },
];

const socialLinks = [
  { name: "facebook", icon: Facebook, href: "https://www.facebook.com/Pressmansme" },
  { name: "linkedin", icon: Linkedin, href: "https://www.linkedin.com/company/pressman-s/posts/?feedView=all" },
  { name: "instagram", icon: Instagram, href: "https://www.instagram.com/pressmansme" },
  // { name: "dribbble", icon: Dribbble, href: "#" },
];

export const Footer = () => {
  const [email, setEmail] = useState("");
  const { homeLogo, region } = useRegion();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle subscription logic
    setEmail("");
  };

  return (
    <footer className="relative overflow-hidden">
      {/* Background with food images overlay */}
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1920&q=80')] bg-cover bg-center" />
      <div className="absolute inset-0 bg-primary/85" />

      <div className="relative z-10">
        {/* Main Footer Content */}
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
            {/* Contact Us */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
            >
              <h3 className="font-display text-xl italic text-cream mb-4">Contact Us</h3>
              <div className="w-12 h-0.5 bg-cream/50 mb-6" />
              
              <div className="space-y-4">
                <div className="flex items-start gap-3 text-cream/90">
                  <MapPin className="w-5 h-5 mt-0.5 flex-shrink-0" />
                  <span className="font-sans text-sm"> United Arab Emirates</span>
                </div>
                <div className="flex items-center gap-3 text-cream/90">
                  <Mail className="w-5 h-5 flex-shrink-0" />
                  <a href="mailto:pressman@gmail.com" className="font-sans text-sm hover:text-cream transition-colors">
                    pressman@gmail.com
                  </a>
                </div>
                <div className="flex items-center gap-3 text-cream/90">
                  <Phone className="w-5 h-5 flex-shrink-0" />
                  <a href="tel:+1234567890" className="font-sans text-sm hover:text-cream transition-colors">
                    (123) 4567 89000
                  </a>
                </div>
              </div>

              {/* Logo */}
              <div className="mt-8">
                <img
                  src={homeLogo}
                  alt="Pressman's Logo"
                  className="w-20 h-20 rounded-full bg-white border-2 border-cream/30"
                />
              </div>
            </motion.div>

            {/* Useful Links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              viewport={{ once: true }}
            >
              <h3 className="font-display text-xl italic text-cream mb-4">Useful Links</h3>
              <div className="w-12 h-0.5 bg-cream/50 mb-6" />
              
              <ul className="space-y-3">
                {usefulLinks.map((link) => (
                  <li key={link.name}>
                    <Link
                      to={link.href}
                      className="font-sans text-sm text-cream/90 hover:text-cream hover:pl-2 transition-all duration-300"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Follow Us Now */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <h3 className="font-display text-xl italic text-cream mb-4">Follow Us Now</h3>
              <div className="w-12 h-0.5 bg-cream/50 mb-6" />
              
              <ul className="space-y-4">
                {socialLinks.map((social) => (
                  <li key={social.name}>
                    <a
                      href={social.href}
                      className="flex items-center gap-3 text-cream/90 hover:text-cream transition-colors group"
                    >
                      <social.icon className="w-5 h-5 group-hover:scale-110 transition-transform" />
                      <span className="font-sans text-sm">{social.name}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Subscribe */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              viewport={{ once: true }}
            >
              <h3 className="font-display text-xl italic text-cream mb-4">Subscribe</h3>
              <div className="w-12 h-0.5 bg-cream/50 mb-6" />
              
              <form onSubmit={handleSubscribe} className="space-y-4">
                <div className="relative">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Your Email"
                    className="w-full px-4 py-3 bg-cream/10 border border-cream/30 rounded-md text-cream placeholder:text-cream/60 font-sans text-sm focus:outline-none focus:border-cream/60 transition-colors"
                    required
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-3 bg-accent text-accent-foreground font-sans font-medium text-sm rounded-md hover:bg-accent/90 transition-all duration-300 hover:shadow-lg"
                >
                  Subscribe Now
                </button>
              </form>
            </motion.div>
          </div>
        </div>

        {/* Copyright Bar */}
        <div className="border-t border-cream/20">
          <div className="max-w-7xl mx-auto px-6 md:px-12 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="font-sans text-sm text-cream/80 text-center md:text-left">
              © 2026 Pressman's. All rights reserved. Designed By ITMakerz Solutions.
            </p>
            
            {/* Back to Top Button */}
            <motion.button
              onClick={scrollToTop}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="w-10 h-10 rounded-full bg-cream/20 border border-cream/30 flex items-center justify-center text-cream hover:bg-cream/30 transition-colors"
            >
              <ArrowUp className="w-5 h-5" />
            </motion.button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
