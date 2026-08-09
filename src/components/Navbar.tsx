import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, Instagram } from "lucide-react";
import {
  BRAND_NAME,
  BRAND_INSTAGRAM,
  BRAND_INSTAGRAM_URL,
  WHATSAPP_LINK,
  IMAGES
} from "../data";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "INICIO", href: "#inicio" },
    { name: "SERVICIOS", href: "#servicios" },
    { name: "NOSOTROS", href: "#nosotros" },
    { name: "GALERÍA", href: "#galeria" },
    { name: "TESTIMONIOS", href: "#testimonios" },
    { name: "CONTACTO", href: "#contacto" },
  ];

  return (
    <>
      <motion.nav
        id="navbar"
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-background/95 backdrop-blur-md py-4 shadow-[0_2px_20px_rgba(48,38,40,0.04)] border-b border-blush/10"
            : "bg-transparent py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Logo / Wordmark */}
          <a
            href="#inicio"
            id="nav-logo"
            className="flex items-center gap-3 group transition-opacity duration-300"
          >
            <div className="w-10 h-10 rounded-full overflow-hidden border border-gold/30 bg-cream flex items-center justify-center p-0.5 shadow-sm">
              <img
                src={IMAGES.logo}
                alt={BRAND_NAME}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover rounded-full"
              />
            </div>
            <span className="font-serif text-lg md:text-xl tracking-widest text-espresso font-semibold uppercase">
              {BRAND_NAME}
            </span>
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="relative text-xs tracking-widest font-sans font-medium text-espresso/80 hover:text-espresso transition-colors duration-200 group py-1"
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-rose-deep transition-all duration-300 group-hover:w-full"></span>
              </a>
            ))}
          </div>

          {/* Desktop Call to Action */}
          <div className="hidden lg:flex items-center gap-5">
            <a
              href={BRAND_INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              id="instagram-icon-link"
              className="text-espresso/70 hover:text-rose-deep transition-colors duration-200"
            >
              <Instagram className="w-4 h-4" />
            </a>
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              id="nav-booking-btn"
              className="bg-espresso text-cream hover:bg-rose-deep text-[11px] tracking-widest font-sans font-semibold uppercase px-6 py-3 transition-all duration-300 shadow-md hover:-translate-y-0.5 active:translate-y-0"
            >
              RESERVAR CITA
            </a>
          </div>

          {/* Mobile Hamburguer and Booking Controls */}
          <div className="lg:hidden flex items-center gap-4">
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-espresso text-cream text-[10px] tracking-wider font-sans font-semibold uppercase px-4 py-2.5 rounded-none shadow-sm"
            >
              RESERVAR
            </a>
            <button
              onClick={() => setIsOpen(!isOpen)}
              id="mobile-menu-toggle"
              aria-label="Toggle menu"
              className="text-espresso hover:text-rose-deep transition-colors duration-200 focus:outline-none"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="fixed top-[73px] left-0 right-0 bg-background border-b border-blush/20 z-40 lg:hidden shadow-lg overflow-hidden"
          >
            <div className="px-6 py-8 flex flex-col gap-6">
              <div className="flex flex-col gap-4">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="text-xs tracking-widest font-medium text-espresso/95 hover:text-rose-deep py-2 border-b border-blush/5 last:border-0"
                  >
                    {link.name}
                  </a>
                ))}
              </div>
              <div className="pt-4 flex items-center justify-between">
                <a
                  href={BRAND_INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-xs tracking-wider text-muted-text hover:text-rose-deep"
                >
                  <Instagram className="w-4 h-4" />
                  <span>{BRAND_INSTAGRAM}</span>
                </a>
                <span className="text-[10px] tracking-widest uppercase text-muted-text">
                  Piura, Perú
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
