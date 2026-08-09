import { motion } from "motion/react";
import { ArrowRight, Sparkles, MessageCircle } from "lucide-react";
import { BRAND_PHONE_DISPLAY, WHATSAPP_LINK } from "../data";

export default function BookingCTA() {
  return (
    <section className="bg-espresso text-cream py-20 md:py-28 relative overflow-hidden">
      {/* Editorial linear details */}
      <div className="absolute top-0 bottom-0 left-12 md:left-24 w-[1px] bg-cream/5 pointer-events-none" />
      <div className="absolute top-0 bottom-0 right-12 md:right-24 w-[1px] bg-cream/5 pointer-events-none" />
      <div className="absolute top-1/4 -right-24 w-48 h-48 rounded-full border border-cream/5 pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
        
        {/* Sparkles element */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center justify-center w-12 h-12 rounded-full border border-cream/20 mb-8 text-gold"
        >
          <Sparkles className="w-5 h-5" />
        </motion.div>

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal tracking-tight mb-6 leading-tight"
        >
          Tu próxima cita <br />
          <span className="serif-italic text-gold font-light">empieza aquí</span>.
        </motion.h2>

        {/* Text */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-base sm:text-lg text-cream/80 font-sans font-light max-w-lg mx-auto mb-10 leading-relaxed"
        >
          Regálate un momento para ti. Experimenta el esmaltado efecto gel de larga duración y el diseño impecable en el espacio de manicura más sofisticado de Piura.
        </motion.p>

        {/* Big CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="inline-block"
        >
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            id="cta-booking-section-btn"
            className="inline-flex items-center gap-3 bg-gold text-espresso hover:bg-cream hover:text-espresso text-xs font-sans font-bold tracking-widest uppercase px-10 py-5 transition-all duration-300 shadow-xl hover:-translate-y-1"
          >
            <MessageCircle className="w-4 h-4 fill-current" />
            RESERVAR MI CITA
            <ArrowRight className="w-4 h-4" />
          </a>
        </motion.div>

        {/* Small contact subtexts */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-6 text-[10px] tracking-widest text-cream/60 uppercase">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-gold" />
            <span>WHATSAPP: {BRAND_PHONE_DISPLAY}</span>
          </div>
          <div className="hidden sm:block w-1.5 h-[1px] bg-cream/20" />
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-gold" />
            <span>PIURA, PERÚ</span>
          </div>
        </div>

      </div>
    </section>
  );
}
