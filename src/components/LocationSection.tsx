import { MapPin, Phone, Instagram, Globe, Navigation, ArrowRight } from "lucide-react";
import {
  BRAND_NAME,
  BRAND_ADDRESS,
  BRAND_PLUS_CODE,
  BRAND_PHONE_DISPLAY,
  BRAND_INSTAGRAM,
  BRAND_INSTAGRAM_URL,
  BRAND_BEACONS_URL,
  BRAND_LOCATION_URL,
  WHATSAPP_LINK
} from "../data";

export default function LocationSection() {
  return (
    <section id="contacto" className="py-20 md:py-28 bg-background relative overflow-hidden">
      {/* Decorative details */}
      <div className="absolute top-1/2 left-0 w-20 h-[1.5px] bg-gold/20" />
      <div className="absolute bottom-10 right-10 w-24 h-24 rounded-full border border-blush/25 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Title Block */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-[10px] md:text-xs tracking-[0.25em] font-sans font-bold text-gold uppercase mb-3 block">
            UBICACIÓN & CONTACTO
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-espresso tracking-tight mb-4">
            Ven a <span className="serif-italic text-rose-deep font-light">conocernos</span>.
          </h2>
          <div className="w-12 h-[1.5px] bg-gold mx-auto mb-6" />
          <p className="text-sm md:text-base text-muted-text font-sans font-light">
            Te esperamos en nuestro salón en Piura para brindarte una experiencia de cuidado única.
          </p>
        </div>

        {/* Content Columns: Info on left, styled Map preview on right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          
          {/* Left Column: Direct Info Card (5 cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between bg-cream border border-blush/15 p-8 md:p-10 relative">
            <div className="absolute top-0 bottom-0 left-0 w-[3px] bg-rose-deep" />

            <div>
              {/* Brand Wordmark Header */}
              <h3 className="font-serif text-lg tracking-widest text-espresso font-semibold uppercase mb-8 border-b border-blush/10 pb-4">
                {BRAND_NAME}
              </h3>

              {/* Information Blocks */}
              <div className="space-y-6">
                
                {/* Location Address */}
                <div className="flex items-start gap-4">
                  <div className="w-9 h-9 rounded-full bg-background border border-blush/10 flex items-center justify-center text-rose-deep flex-shrink-0 mt-0.5">
                    <MapPin className="w-4.5 h-4.5" />
                  </div>
                  <div>
                    <span className="text-[10px] tracking-widest text-gold font-bold block uppercase mb-1">
                      DIRECCIÓN
                    </span>
                    <span className="text-xs sm:text-sm text-espresso font-sans font-medium block">
                      {BRAND_ADDRESS}
                    </span>
                    <span className="text-[11px] text-muted-text font-sans font-light mt-1 block">
                      Plus Code: <strong className="font-semibold">{BRAND_PLUS_CODE}</strong>
                    </span>
                  </div>
                </div>

                {/* WhatsApp Phone */}
                <div className="flex items-start gap-4">
                  <div className="w-9 h-9 rounded-full bg-background border border-blush/10 flex items-center justify-center text-rose-deep flex-shrink-0 mt-0.5">
                    <Phone className="w-4.5 h-4.5" />
                  </div>
                  <div>
                    <span className="text-[10px] tracking-widest text-gold font-bold block uppercase mb-1">
                      WHATSAPP
                    </span>
                    <a
                      href={WHATSAPP_LINK}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs sm:text-sm text-espresso font-sans font-medium hover:text-rose-deep transition-colors duration-200 block"
                    >
                      {BRAND_PHONE_DISPLAY}
                    </a>
                    <span className="text-[10px] text-muted-text font-sans font-light mt-0.5 block">
                      Reservas y consultas directas
                    </span>
                  </div>
                </div>

                {/* Instagram Link */}
                <div className="flex items-start gap-4">
                  <div className="w-9 h-9 rounded-full bg-background border border-blush/10 flex items-center justify-center text-rose-deep flex-shrink-0 mt-0.5">
                    <Instagram className="w-4.5 h-4.5" />
                  </div>
                  <div>
                    <span className="text-[10px] tracking-widest text-gold font-bold block uppercase mb-1">
                      INSTAGRAM
                    </span>
                    <a
                      href={BRAND_INSTAGRAM_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs sm:text-sm text-espresso font-sans font-medium hover:text-rose-deep transition-colors duration-200 block"
                    >
                      {BRAND_INSTAGRAM}
                    </a>
                  </div>
                </div>

                {/* Beacons Link */}
                <div className="flex items-start gap-4">
                  <div className="w-9 h-9 rounded-full bg-background border border-blush/10 flex items-center justify-center text-rose-deep flex-shrink-0 mt-0.5">
                    <Globe className="w-4.5 h-4.5" />
                  </div>
                  <div>
                    <span className="text-[10px] tracking-widest text-gold font-bold block uppercase mb-1">
                      ENLACES BEACONS
                    </span>
                    <a
                      href={BRAND_BEACONS_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs sm:text-sm text-espresso font-sans font-medium hover:text-rose-deep transition-colors duration-200 block underline underline-offset-4"
                    >
                      beacons.ai/nailsprettyhouse
                    </a>
                  </div>
                </div>

              </div>
            </div>

            {/* Writing to Whatsapp Action */}
            <div className="mt-10 pt-6 border-t border-blush/10">
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                id="location-write-whatsapp-btn"
                className="inline-flex items-center gap-2 text-xs font-sans font-bold tracking-widest text-rose-deep hover:text-espresso transition-colors duration-300 uppercase"
              >
                ESCRÍBENOS POR WHATSAPP
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>

          </div>

          {/* Right Column: High-End Custom Map Card (7 cols) */}
          <div className="lg:col-span-7 relative flex flex-col justify-between bg-cream border border-blush/15 p-8 md:p-10 shadow-sm overflow-hidden min-h-[350px] lg:min-h-[auto]">
            {/* Elegant schematic architectural line pattern mimicking map coordinates */}
            <div className="absolute inset-0 opacity-15 pointer-events-none">
              <div className="absolute top-0 bottom-0 left-1/4 w-[1px] bg-gold" />
              <div className="absolute top-0 bottom-0 left-2/4 w-[1px] bg-gold" />
              <div className="absolute top-0 bottom-0 left-3/4 w-[1px] bg-gold" />
              <div className="absolute left-0 right-0 top-1/4 h-[1px] bg-gold" />
              <div className="absolute left-0 right-0 top-2/4 h-[1px] bg-gold" />
              <div className="absolute left-0 right-0 top-3/4 h-[1px] bg-gold" />
            </div>

            {/* Stylized visual pointer in center of "map grid" */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
              <div className="relative">
                {/* Pulsing visual circle rings */}
                <div className="absolute -inset-4 rounded-full border border-gold/40 animate-ping opacity-75" />
                <div className="absolute -inset-8 rounded-full border border-blush/20 animate-pulse opacity-40" />
                <div className="w-12 h-12 rounded-full bg-espresso flex items-center justify-center text-gold shadow-lg relative z-10 border border-gold/30">
                  <MapPin className="w-6 h-6" />
                </div>
              </div>
              <div className="mt-3 bg-espresso text-cream text-[10px] tracking-widest uppercase py-1.5 px-3 shadow-md border border-gold/20 relative z-10">
                PRETTY HOUSE NAILS
              </div>
            </div>

            {/* Bottom Graphic Description */}
            <div className="relative z-10 mt-auto">
              <div className="bg-background/90 backdrop-blur-sm p-6 border border-blush/15 max-w-md shadow-md">
                <span className="text-[10px] tracking-widest text-gold font-bold block uppercase mb-1">
                  CÓMO LLEGAR AL SALÓN
                </span>
                <span className="text-xs text-muted-text font-sans font-light block leading-relaxed mb-4">
                  Ubicados en la tranquila Urbanización de Piura. Consúltanos o haz clic en el botón de navegación para trazar tu ruta directa usando Google Maps.
                </span>
                
                <a
                  href={BRAND_LOCATION_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  id="navigation-maps-btn"
                  className="inline-flex items-center gap-2 bg-espresso text-cream hover:bg-rose-deep text-[11px] font-sans font-bold tracking-widest uppercase px-6 py-3 transition-colors duration-300 shadow-md"
                >
                  <Navigation className="w-3.5 h-3.5 fill-current" />
                  CÓMO LLEGAR EN GOOGLE MAPS →
                </a>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
