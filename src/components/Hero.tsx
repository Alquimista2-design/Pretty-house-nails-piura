import { motion } from "motion/react";
import { ArrowRight, Sparkles } from "lucide-react";
import { IMAGES, WHATSAPP_LINK } from "../data";

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative min-h-[92vh] pt-24 md:pt-32 flex items-center bg-background overflow-hidden"
    >
      {/* Editorial delicate background grid / lines */}
      <div className="absolute inset-0 pointer-events-none opacity-25">
        <div className="absolute top-0 bottom-0 left-12 md:left-24 w-[1px] bg-blush/25" />
        <div className="absolute top-0 bottom-0 right-12 md:right-24 w-[1px] bg-blush/25" />
        <div className="absolute top-1/3 left-0 right-0 h-[1px] bg-blush/20" />
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 py-12 md:py-20 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Text Column: 45% (approx 5 cols in a 12-col grid) */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            {/* Elegant eyebrow */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="flex items-center gap-2 mb-4"
            >
              <span className="h-[1px] w-8 bg-gold" />
              <span className="text-[10px] md:text-xs tracking-[0.25em] font-sans font-bold text-gold uppercase">
                PRETTY HOUSE NAILS · PIURA
              </span>
            </motion.div>

            {/* Editorial Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
              className="font-serif text-[42px] sm:text-[56px] lg:text-[68px] leading-[1.05] text-espresso font-normal tracking-tight mb-6"
            >
              Tus uñas, <br />
              <span className="serif-italic font-light text-rose-deep">tu momento</span>, <br />
              tu poder.
            </motion.h1>

            {/* Paragraph */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-sm md:text-base text-muted-text max-w-md font-sans font-light leading-relaxed mb-8 md:mb-10"
            >
              Especialistas en esmaltado efecto gel de larga duración y diseños personalizados en Piura. Transformamos nuestro salón en un espacio pensado para que te sientas única y poderosa.
            </motion.p>

            {/* CTA Controls */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="flex flex-col sm:flex-row gap-4 items-stretch sm:items-center mb-10"
            >
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                id="hero-cta-whatsapp"
                className="bg-espresso text-cream hover:bg-rose-deep text-xs font-sans font-bold tracking-widest uppercase px-8 py-4 flex items-center justify-center gap-3 transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-0.5"
              >
                RESERVAR MI CITA
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
              <a
                href="#servicios"
                id="hero-cta-services"
                className="border border-espresso/20 text-espresso hover:border-espresso text-xs font-sans font-bold tracking-widest uppercase px-8 py-4 flex items-center justify-center transition-colors duration-300"
              >
                VER SERVICIOS
              </a>
            </motion.div>

            {/* 7 Years of Experience Pill Badge */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.7 }}
              className="flex items-center gap-3"
            >
              <div className="w-8 h-8 rounded-full bg-blush/30 flex items-center justify-center text-rose-deep">
                <Sparkles className="w-4 h-4" />
              </div>
              <div>
                <span className="text-[10px] tracking-widest text-espresso font-semibold uppercase block leading-none">
                  7 AÑOS DE EXPERIENCIA
                </span>
                <span className="text-[9px] text-muted-text font-sans block mt-0.5">
                  Garantizando esmaltado gel impecable y cuidado premium
                </span>
              </div>
            </motion.div>
          </div>

          {/* Right Image Column: 55% (approx 7 cols) */}
          <div className="lg:col-span-7 relative h-full flex items-center justify-center">
            {/* Fine line details & organic geometry */}
            <div className="absolute top-1/4 -left-6 w-12 h-12 rounded-full border border-gold/20 flex items-center justify-center font-serif text-[10px] text-gold pointer-events-none">
              01
            </div>
            <div className="absolute -bottom-6 right-1/4 w-32 h-32 rounded-full border-[1.5px] border-blush/10 pointer-events-none" />

            {/* Main Picture Frame */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1.2, ease: "easeOut" }}
              className="relative aspect-[3/4] w-full max-w-[460px] overflow-hidden bg-cream border border-blush/20 shadow-2xl"
            >
              <img
                src={IMAGES.hero}
                alt="Manicura premium de Pretty House Nails"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-[4s] hover:scale-105"
              />

              {/* Float Overlay Info */}
              <div className="absolute bottom-6 left-6 right-6 bg-background/80 backdrop-blur-md p-5 border border-cream/50 flex items-center justify-between shadow-md">
                <div>
                  <span className="text-[9px] tracking-widest text-gold uppercase block font-semibold">
                    ESTILO AESTHETIC
                  </span>
                  <span className="font-serif text-sm text-espresso font-medium block mt-0.5">
                    Detalle Francés Dorado
                  </span>
                </div>
                <span className="text-xs font-serif italic text-rose-deep font-semibold">
                  Magia en tus uñas
                </span>
              </div>
            </motion.div>

            {/* Small absolute graphic label */}
            <div className="absolute -right-4 top-1/3 origin-right rotate-90 text-[10px] tracking-[0.3em] uppercase text-muted-text font-sans font-light hidden sm:block">
              PRETTY HOUSE NAILS · PIURA
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
