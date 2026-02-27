import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import logo from "@/logo.png";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Our Market", href: "#market" },
  { label: "Clients", href: "#clients" },
  { label: "Reviews", href: "#reviews" },
];

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (href: string) => {
    setIsMobileOpen(false);
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled
          ? "bg-background/80 backdrop-blur-xl border-b border-border shadow-sm py-2"
          : "bg-transparent py-4"
        }`}
    >
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between h-14">
          <button onClick={() => scrollTo("#home")} className="flex items-center gap-3">
            <img src={logo} alt="LMSI Logo" className="h-12 lg:h-14 w-auto object-contain" />
            <div className="hidden sm:flex flex-col text-left">
              <span className={`font-heading font-bold text-sm leading-none tracking-tight transition-colors ${isScrolled ? "text-foreground" : "text-white"}`}>LMSI</span>
              <span className={`text-[10px] uppercase tracking-wider font-semibold transition-colors ${isScrolled ? "text-muted-foreground" : "text-white/80"}`}>Manpower Services</span>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-2">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => scrollTo(link.href)}
                className={`px-3 py-2 rounded-md font-sans text-sm font-medium transition-all duration-200 hover:bg-neutral-500/10 ${isScrolled
                    ? "text-muted-foreground hover:text-foreground"
                    : "text-white/90 hover:text-white"
                  }`}
              >
                {link.label}
              </button>
            ))}
            <div className={`h-6 w-px mx-2 ${isScrolled ? "bg-border" : "bg-white/20"}`} />
            <button
              onClick={() => scrollTo("#contact")}
              className={`px-5 py-2 rounded-md font-sans text-sm font-semibold transition-all duration-200 shadow-sm ${isScrolled
                  ? "bg-primary text-primary-foreground hover:bg-primary/90"
                  : "bg-white text-slate-900 hover:bg-white/90"
                }`}
            >
              Inquire Now
            </button>
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsMobileOpen(!isMobileOpen)}
            className={`lg:hidden p-2 rounded-md transition-colors ${isScrolled ? "text-foreground hover:bg-secondary" : "text-white hover:bg-white/10"
              }`}
            aria-label="Toggle menu"
          >
            {isMobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden absolute top-full left-0 right-0 bg-background border-b border-border shadow-lg"
          >
            <div className="px-4 py-6 flex flex-col gap-2">
              {navLinks.map((link) => (
                <button
                  key={link.href}
                  onClick={() => scrollTo(link.href)}
                  className="w-full text-left px-4 py-3 rounded-lg text-foreground font-sans font-medium hover:bg-secondary transition-colors"
                >
                  {link.label}
                </button>
              ))}
              <div className="mt-4 pt-4 border-t border-border">
                <button
                  onClick={() => scrollTo("#contact")}
                  className="w-full bg-primary text-primary-foreground px-4 py-3 rounded-lg font-sans font-semibold shadow-sm hover:bg-primary/90 transition-colors"
                >
                  Inquire Now
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
