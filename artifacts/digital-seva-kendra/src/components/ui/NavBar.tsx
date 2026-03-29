import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Blog", href: "/blog" },
  { label: "About Us", href: "/about" },
  { label: "Contact Us", href: "/contact" },
];

export function NavBar() {
  const [location] = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu when route changes
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  return (
    <nav className={`sticky top-0 z-50 w-full transition-all duration-300 ${
      isScrolled ? "bg-white/95 backdrop-blur-md shadow-md py-2" : "bg-white py-4"
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          
          {/* Logo & Government Emblems */}
          <div className="flex items-center gap-6">
            <Link href="/" className="flex items-center gap-2">
              <img 
                src={`${import.meta.env.BASE_URL}images/logo.png`} 
                alt="Digital Seva Kendra Logo" 
                className="h-10 w-auto sm:h-12"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="%231a56db" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>';
                }}
              />
              <span className="font-display font-bold text-xl sm:text-2xl text-primary leading-none">
                Digital Seva <br/><span className="text-secondary text-lg">Kendra</span>
              </span>
            </Link>
            
            {/* Government Logos placeholders */}
            <div className="hidden lg:flex items-center gap-3 border-l-2 border-muted pl-6">
              <div className="h-10 w-24 bg-gradient-to-r from-orange-100 to-green-100 rounded-md border border-border/50 flex items-center justify-center text-[10px] font-bold text-muted-foreground">
                Digital India
              </div>
              <div className="h-10 w-16 bg-gradient-to-br from-blue-50 to-indigo-100 rounded-md border border-border/50 flex items-center justify-center text-[10px] font-bold text-muted-foreground">
                MyGov
              </div>
            </div>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            <div className="flex items-center gap-6">
              {NAV_LINKS.map((link) => (
                <Link 
                  key={link.href} 
                  href={link.href}
                  className={`text-sm font-semibold transition-colors hover:text-secondary ${
                    location === link.href ? "text-secondary" : "text-foreground"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </div>
            
            <Link href="/register" className="bg-secondary hover:bg-secondary/90 text-white px-6 py-2.5 rounded-xl font-bold shadow-lg shadow-secondary/25 hover:shadow-xl hover:shadow-secondary/30 hover:-translate-y-0.5 transition-all duration-200">
              Register
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden p-2 text-foreground"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-border mt-2 overflow-hidden"
          >
            <div className="flex flex-col px-4 py-4 gap-4">
              {NAV_LINKS.map((link) => (
                <Link 
                  key={link.href} 
                  href={link.href}
                  className={`text-base font-semibold p-2 rounded-lg ${
                    location === link.href ? "bg-primary/5 text-primary" : "text-foreground"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <Link href="/register" className="bg-secondary text-white text-center px-6 py-3 rounded-xl font-bold mt-2">
                Register Now
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
