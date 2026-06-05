import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu } from "lucide-react";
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

export const Navigation = ({ navTextColor }: { navTextColor: string }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { logo } = useRegion();

  return (
    <nav className="absolute top-8 left-44 md:right-12 lg:right-20 z-30">
      {/* Desktop Navigation */}
      <ul className="hidden md:flex items-center gap-8 lg:gap-12">
        {navLinks.map((link) => (
          <li key={link.name}>
            <Link
              to={link.href}
              className="font-sans text-sm lg:text-base font-medium tracking-wide transition-all duration-300 relative"
              style={{ color: navTextColor }}
            >
              {link.name}
            </Link>
          </li>
        ))}
        <li>
          <RegionSelector variant="light" />
        </li>
      </ul>

      {/* Mobile Hamburger Menu */}
      <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
        <SheetTrigger asChild>
          <button 
            className="md:hidden p-2" 
            style={{ color: navTextColor }}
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

            {/* Mobile Region Selector */}
            <div className="px-4 mb-4">
              <RegionSelector variant="dark" />
            </div>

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
    </nav>
  );
};
