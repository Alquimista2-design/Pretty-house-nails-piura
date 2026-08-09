import { motion } from "motion/react";
import { Sparkles, Heart, Crown, Home, ArrowUpRight, HelpCircle } from "lucide-react";
import { SERVICES, WHATSAPP_LINK } from "../data";

// Icon mapper for Lucide icons
function renderIcon(iconName: string) {
  switch (iconName) {
    case "Sparkles":
      return <Sparkles className="w-5 h-5 text-gold transition-colors duration-300 group-hover:text-rose-deep" />;
    case "Heart":
      return <Heart className="w-5 h-5 text-gold transition-colors duration-300 group-hover:text-rose-deep" />;
    case "Crown":
      return <Crown className="w-5 h-5 text-gold transition-colors duration-300 group-hover:text-rose-deep" />;
    case "Home":
      return <Home className="w-5 h-5 text-gold transition-colors duration-300 group-hover:text-rose-deep" />;
    default:
      return <Sparkles className="w-5 h-5 text-gold transition-colors duration-300 group-hover:text-rose-deep" />;
  }
}

export default function ServicesSection() {
  return (
    <section id="servicios" className="py-20 md:py-28 bg-cream border-y border-blush/10 relative">
      {/* Decorative details */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1px] h-20 bg-blush/20" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Header Block */}
        <div className="text-center max-w-2xl mx-auto mb-16 md:mb-20">
          <span className="text-[10px] md:text-xs tracking-[0.25em] font-sans font-bold text-gold uppercase mb-3 block">
            NUESTRAS ESPECIALIDADES
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-espresso tracking-tight mb-4">
            Diseñadas para <span className="serif-italic text-rose-deep font-light">ti</span>.
          </h2>
          <div className="w-12 h-[1.5px] bg-gold mx-auto mb-6" />
          <p className="text-sm md:text-base text-muted-text font-sans font-light leading-relaxed">
            Cuidado, detalle y acabados impecables pensados para que tus manos y pies se sientan tan especiales y poderosos como tú.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {SERVICES.map((service, idx) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="group relative bg-background border border-blush/15 p-8 flex flex-col justify-between transition-all duration-300 hover:shadow-xl hover:-translate-y-2 rounded-none overflow-hidden"
            >
              {/* Top hover accent bar */}
              <div className="absolute top-0 left-0 right-0 h-[2.5px] bg-rose-deep scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />

              <div>
                {/* Number & Icon Header */}
                <div className="flex items-center justify-between mb-8">
                  <span className="font-serif text-sm tracking-widest text-gold font-light">
                    {service.number}
                  </span>
                  <div className="w-10 h-10 rounded-full bg-background border border-blush/10 flex items-center justify-center group-hover:border-rose-deep transition-colors duration-300">
                    {renderIcon(service.icon)}
                  </div>
                </div>

                {/* Title */}
                <h3 className="font-serif text-lg tracking-wider text-espresso font-semibold uppercase mb-3">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-xs sm:text-sm text-muted-text font-sans font-light leading-relaxed mb-6">
                  {service.description}
                </p>
              </div>

              {/* Bottom Details (e.g. Note, WhatsApp reserve action) */}
              <div>
                {service.note && (
                  <div className="flex items-start gap-1.5 mb-5 bg-background/50 border-l border-gold p-2">
                    <HelpCircle className="w-3.5 h-3.5 text-gold flex-shrink-0 mt-0.5" />
                    <span className="text-[10px] text-muted-text font-sans leading-relaxed">
                      {service.note}
                    </span>
                  </div>
                )}

                <a
                  href={WHATSAPP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between pt-4 border-t border-blush/5 text-[11px] tracking-widest font-sans font-bold text-espresso group-hover:text-rose-deep transition-colors duration-300 uppercase"
                >
                  <span>RESERVAR</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 text-gold" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Small Notice */}
        <div className="mt-12 text-center">
          <span className="text-[10px] tracking-widest text-muted-text font-sans uppercase">
            * CONSULTA TARIFAS Y DISPONIBILIDAD DE FECHAS DIRECTAMENTE VÍA WHATSAPP *
          </span>
        </div>

      </div>
    </section>
  );
}
