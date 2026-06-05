import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet";
import logo from "@/assets/newlogo.png";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Menu", href: "/menu" },
  { name: "About", href: "/about" },
  { name: "Location", href: "/location" },
  { name: "Careers", href: "/careers" },
  { name: "Franchising", href: "/franchising" },
  { name: "Contact Us", href: "/contact" },
];

interface PageHeaderProps {
  variant?: "light" | "dark";
}

export const PageHeader = ({ variant = "dark" }: PageHeaderProps) => {
  const isLight = variant === "light";
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  return (
    <header className={`absolute top-0 left-0 right-0 z-40 ${isLight ? "bg-white/95 backdrop-blur-sm shadow-sm" : ""}`}>
      <div className="max-w-7xl mx-auto px-4 md:px-12">
        <div className="flex items-center justify-between h-20 md:h-24">
          {/* Logo */}
          <Link to="/" className="flex-shrink-0">
            <img 
              src={logo} 
              alt="Pressman's" 
              className="h-12 md:h-16 w-auto"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8 lg:gap-12">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                className={`font-sans text-sm lg:text-base font-medium tracking-wide transition-all duration-300 relative after:content-[''] after:absolute after:left-0 after:-bottom-1 after:h-0.5 after:transition-all after:duration-300 after:w-0 hover:after:w-full ${
                  isLight 
                    ? "text-primary hover:text-primary/80 after:bg-primary" 
                    : "text-white/90 hover:text-white after:bg-accent"
                }`}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Desktop CTA Button */}
          <Button
            className={`hidden md:inline-flex rounded-full px-6 py-2 font-semibold transition-all duration-300 ${
              isLight 
                ? "bg-primary text-primary-foreground hover:bg-primary/90" 
                : "bg-accent text-accent-foreground hover:bg-accent/90"
            }`}
          >
            Order Now
          </Button>

          {/* Mobile Hamburger Menu */}
          <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
            <SheetTrigger asChild>
              <button 
                className={`md:hidden p-2 ${isLight ? "text-primary" : "text-white"}`}
                aria-label="Open menu"
              >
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
                    className="w-12 h-12 rounded-full border-2 border-primary/20"
                  />
                  <span className="text-primary font-display text-lg font-bold">
                    PRESSMAN'S
                  </span>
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

                {/* Mobile CTA Button */}
                <Link
                  to="/menu"
                  onClick={() => setMobileMenuOpen(false)}
                  className="mx-4 mb-8 flex items-center justify-center gap-2 bg-primary text-primary-foreground px-5 py-3 rounded-full font-medium text-base transition-all duration-300 hover:bg-primary/90"
                >
                  Order Now
                </Link>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
};
