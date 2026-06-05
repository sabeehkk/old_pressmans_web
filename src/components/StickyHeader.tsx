import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet";
import { RegionSelector } from "@/components/RegionSelector";
import { useRegion } from "@/contexts/RegionContext";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Menu", href: "/menu" },
  { name: "About", href: "/about" },
  { name: "Location", href: "/location" },
  { name: "Careers", href: "/careers" },
  { name: "Franchising", href: "/franchising" },
  { name: "Contact Us", href: "/contact" },
];

export const StickyHeader = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { logo, region } = useRegion();
  const buttonBg = region === "india" ? "#134413" : undefined;

  useEffect(() => {
    const handleScroll = () => {
      const scrollThreshold = 300;
      setIsVisible(window.scrollY > scrollThreshold);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);  
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.header
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -100, opacity: 0 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="fixed top-0 left-0 right-0 z-50 bg-white shadow-lg"
        >
          <div className="max-w-7xl mx-auto px-4 md:px-12 py-3 flex items-center justify-between">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3">
              <img
                src={logo}
                alt="Pressman's Logo"
                loading="eager"
                decoding="sync"
                fetchPriority="high"
                className={region === "india" 
                  ? "w-10 h-10 md:w-[8.5rem] md:h-14 object-contain" 
                  : "w-10 h-10 md:w-14 md:h-14 rounded-full border-2 border-primary/20"
                }
              />
              {region === "dubai" && (
                <span className="hidden sm:block text-primary font-display text-lg font-bold tracking-wide">
                  PRESSMAN'S
                </span>
              )}      
              
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:block">
              <ul className="flex items-center gap-6 lg:gap-10">
                {navLinks.map((link) => (
                  <li key={link.name}>
                    <Link
                      to={link.href}
                      className="text-muted-foreground font-sans text-sm lg:text-base font-medium tracking-wide transition-all duration-300 hover:text-primary relative after:content-[''] after:absolute after:left-0 after:-bottom-1 after:h-0.5 after:bg-primary after:transition-all after:duration-300 after:w-0 hover:after:w-full"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Desktop CTA + Region */}
            
            <div className="hidden md:flex items-center gap-4">
              <RegionSelector variant="dark" />
              <Link
                to="/menu"
                style={buttonBg ? { backgroundColor: buttonBg } : undefined}
                className="flex items-center gap-2 bg-primary text-white px-5 py-2.5 rounded-full font-medium text-sm transition-all duration-300 hover:opacity-90 hover:shadow-lg"
              >
                Order Now
              </Link>
            </div>

            {/* Mobile Hamburger Menu */}
            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger asChild>
                <button className="md:hidden p-2 text-primary" aria-label="Open menu">
                  <Menu className="w-6 h-6" />
                </button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[280px] bg-background">
                <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
                <div className="flex flex-col h-full pt-8">
                  {/* Mobile Logo */}
                  <div className="flex items-center gap-3 mb-8 px-2">
                    <img
                      src={logo}
                      alt="Pressman's Logo"
                      className={`w-12 h-12 ${region === "dubai" ? "rounded-full border-2 border-primary/20" : ""}`}
                    />
                    {region === "dubai" && (
                      <span className="text-primary font-display text-lg font-bold">
                        PRESSMAN'S
                      </span>
                    )}
                  </div>

                  {/* Mobile Navigation Links */}
                  <nav className="flex-1">
                    <ul className="flex flex-col gap-2">
                      {navLinks.map((link) => (
                        <li key={link.name}>
                        <Link
                          to={link.href}
                          onClick={() => setMobileMenuOpen(false)}
                          className="block px-4 py-3 text-foreground font-sans text-base font-medium tracking-wide transition-all duration-300 hover:text-primary hover:bg-primary/5 rounded-lg"
                        >
                          {link.name}
                        </Link>
                        </li>
                      ))}
                    </ul>
                  </nav>

                  {/* Mobile Region Selector */}
                  <div className="px-4 mb-4">
                    <RegionSelector variant="dark" />
                  </div>

                  {/* Mobile CTA Button */}
                  <Link
                    to="/menu"
                    onClick={() => setMobileMenuOpen(false)}
                    style={buttonBg ? { backgroundColor: buttonBg } : undefined}
                    className="mx-4 mb-8 flex items-center justify-center gap-2 bg-primary text-primary-foreground px-5 py-3 rounded-full font-medium text-base transition-all duration-300 hover:opacity-90"
                  >
                    Order Now
                  </Link>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </motion.header>
      )}
    </AnimatePresence>
  );
};
