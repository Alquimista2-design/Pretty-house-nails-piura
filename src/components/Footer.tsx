import { BRAND_NAME, BRAND_PHONE_DISPLAY, WHATSAPP_LINK, BRAND_INSTAGRAM_URL } from "../data";
import { Instagram, ArrowUp, Facebook } from "lucide-react";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-espresso text-cream/90 pt-16 pb-10 border-t border-cream/5 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-16 pb-12 border-b border-cream/5">
          
          {/* Col 1: Wordmark & Brand claim (5 columns) */}
          <div className="lg:col-span-5">
            <span className="font-serif text-xl sm:text-2xl tracking-widest text-cream uppercase font-semibold block mb-4">
              {BRAND_NAME}
            </span>
            <p className="text-xs sm:text-sm text-cream/60 font-sans font-light leading-relaxed max-w-sm mb-6">
              Especialistas en esmaltado efecto gel de larga duración, pedicure y diseños personalizados hechos a mano. Cuidado en cada detalle para hacerte sentir única y poderosa.
            </p>
            
            {/* Social Icons */}
            <div className="flex items-center gap-4">
              <a
                href={BRAND_INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full border border-cream/10 flex items-center justify-center text-cream hover:text-gold hover:border-gold transition-all duration-300"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  alert("Facebook de Pretty House Nails disponible próximamente.");
                }}
                className="w-8 h-8 rounded-full border border-cream/10 flex items-center justify-center text-cream hover:text-gold hover:border-gold transition-all duration-300"
                aria-label="Facebook (Placeholder)"
              >
                <Facebook className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Col 2: Navigation Links (3 columns) */}
          <div className="lg:col-span-3">
            <span className="text-[10px] tracking-widest text-gold font-bold uppercase block mb-4">
              NAVEGACIÓN
            </span>
            <ul className="space-y-3 text-xs sm:text-sm font-sans font-light">
              <li>
                <a href="#inicio" className="text-cream/75 hover:text-gold transition-colors duration-200">
                  INICIO
                </a>
              </li>
              <li>
                <a href="#servicios" className="text-cream/75 hover:text-gold transition-colors duration-200">
                  SERVICIOS
                </a>
              </li>
              <li>
                <a href="#nosotros" className="text-cream/75 hover:text-gold transition-colors duration-200">
                  NOSOTROS
                </a>
              </li>
              <li>
                <a href="#galeria" className="text-cream/75 hover:text-gold transition-colors duration-200">
                  GALERÍA
                </a>
              </li>
              <li>
                <a href="#testimonios" className="text-cream/75 hover:text-gold transition-colors duration-200">
                  TESTIMONIOS
                </a>
              </li>
              <li>
                <a href="#contacto" className="text-cream/75 hover:text-gold transition-colors duration-200">
                  CONTACTO
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Contact & Reservar (4 columns) */}
          <div className="lg:col-span-4">
            <span className="text-[10px] tracking-widest text-gold font-bold uppercase block mb-4">
              RESERVAS & DATOS
            </span>
            
            <div className="space-y-4 text-xs sm:text-sm font-sans font-light text-cream/75 mb-6">
              <div>
                <span className="block font-semibold text-cream/90 text-xs">Ubicación</span>
                <span>Piura, Perú · Urbanización 20000</span>
              </div>
              <div>
                <span className="block font-semibold text-cream/90 text-xs">Teléfono / WhatsApp</span>
                <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="hover:text-gold transition-colors">
                  {BRAND_PHONE_DISPLAY}
                </a>
              </div>
            </div>

            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-gold text-espresso hover:bg-cream hover:text-espresso text-[11px] font-sans font-bold tracking-widest uppercase px-6 py-3.5 transition-colors duration-300 shadow-md"
            >
              RESERVAR CITA →
            </a>
          </div>

        </div>

        {/* Bottom copyright row */}
        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-[11px] text-cream/40 font-sans font-light">
          <span>
            © 2026 {BRAND_NAME}. Todos los derechos reservados.
          </span>
          
          {/* Scroll to top button */}
          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 hover:text-gold transition-colors focus:outline-none cursor-pointer"
            aria-label="Scroll to top"
          >
            <span>SUBIR</span>
            <div className="w-6 h-6 rounded-full border border-cream/10 flex items-center justify-center">
              <ArrowUp className="w-3.5 h-3.5" />
            </div>
          </button>
        </div>

      </div>
    </footer>
  );
}
