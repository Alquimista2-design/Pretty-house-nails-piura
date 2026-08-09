import { motion } from "motion/react";
import { Sparkles, CheckCircle } from "lucide-react";
import { IMAGES } from "../data";

export default function AboutSection() {
  return (
    <section id="nosotros" className="py-20 md:py-28 bg-background relative overflow-hidden">
      {/* Decorative details */}
      <div className="absolute right-0 top-10 w-24 h-[1px] bg-gold/25" />
      <div className="absolute left-6 bottom-1/4 w-[1px] h-32 bg-blush/20" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Column 1: Image Frame (5 cols in desktop) */}
          <div className="lg:col-span-6 order-2 lg:order-1 relative">
            <div className="absolute -top-4 -left-4 w-12 h-12 border-t-[1.5px] border-l-[1.5px] border-gold/40 pointer-events-none" />
            <div className="absolute -bottom-4 -right-4 w-12 h-12 border-b-[1.5px] border-r-[1.5px] border-gold/40 pointer-events-none" />
            
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="aspect-[4/3] w-full overflow-hidden bg-cream shadow-xl border border-blush/10"
            >
              <img
                src={IMAGES.salon}
                alt="Ambiente acogedor y exclusivo del salón Pretty House Nails"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-[3s] hover:scale-105"
              />
            </motion.div>

            {/* Decorative text underneath image */}
            <div className="mt-3 flex justify-between items-center px-1 text-[10px] tracking-widest text-muted-text font-sans uppercase">
              <span>PIURA, PERÚ</span>
              <span>ESTÉTICA & DISEÑO EDITORIAL</span>
            </div>
          </div>

          {/* Column 2: Emotional Copy (6 cols in desktop) */}
          <div className="lg:col-span-6 lg:pl-4 order-1 lg:order-2">
            
            {/* Section Eyebrow */}
            <div className="flex items-center gap-2 mb-4">
              <span className="text-[10px] md:text-xs tracking-[0.25em] font-sans font-bold text-gold uppercase">
                MÁS QUE UÑAS
              </span>
            </div>

            {/* Heading */}
            <motion.h2
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal leading-[1.15] text-espresso tracking-tight mb-6"
            >
              Un espacio pensado para que te sientas{" "}
              <span className="serif-italic text-rose-deep font-light">única</span> y{" "}
              <span className="serif-italic text-rose-deep font-light">poderosa</span>.
            </motion.h2>

            {/* Main Text */}
            <p className="text-sm sm:text-base text-muted-text font-sans font-light leading-relaxed mb-6">
              En Pretty House Nails creemos que cuidar de ti también es una forma de sentirte bien. No se trata solo de hacerse las uñas; es regalarte un momento de paz, consentirte en un ambiente acogedor y salir sintiéndote dueña de tu estilo.
            </p>

            <p className="text-sm sm:text-base text-muted-text font-sans font-light leading-relaxed mb-8">
              Creamos un refugio limpio, higiénico y elegante en Piura, donde la precisión técnica y la calidez humana de Nicky se unen para lograr acabados impecables utilizando materiales de la más alta calidad profesional.
            </p>

            {/* Italicized Highlight Block */}
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="border-l-2 border-gold pl-6 py-1 mb-8"
            >
              <p className="font-serif italic text-base sm:text-lg text-rose-deep leading-relaxed">
                "Tu momento de desconectar, consentirte y volver a sentirte tú."
              </p>
            </motion.div>

            {/* Key Value Points */}
            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center gap-2.5">
                <CheckCircle className="w-4 h-4 text-gold flex-shrink-0" />
                <span className="text-xs font-sans font-semibold tracking-wider text-espresso uppercase">
                  MÁXIMA HIGIENE
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <CheckCircle className="w-4 h-4 text-gold flex-shrink-0" />
                <span className="text-xs font-sans font-semibold tracking-wider text-espresso uppercase">
                  NICKY EXPERT CARE
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <CheckCircle className="w-4 h-4 text-gold flex-shrink-0" />
                <span className="text-xs font-sans font-semibold tracking-wider text-espresso uppercase">
                  ACABADO EFECTO GEL
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <CheckCircle className="w-4 h-4 text-gold flex-shrink-0" />
                <span className="text-xs font-sans font-semibold tracking-wider text-espresso uppercase">
                  DISEÑOS ÚNICOS
                </span>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
