import { motion } from "motion/react";
import { Sparkles, Award, ShieldCheck } from "lucide-react";
import { IMAGES } from "../data";

export default function AboutNicky() {
  return (
    <section className="py-20 md:py-28 bg-background relative overflow-hidden">
      {/* Editorial detail grid lines */}
      <div className="absolute top-0 bottom-0 right-12 md:right-24 w-[1px] bg-blush/10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Column 1: Editorial portrait photo representing professional beauty work (5 cols) */}
          <div className="lg:col-span-5 relative">
            <div className="absolute -top-4 -right-4 w-12 h-12 border-t-[1.5px] border-r-[1.5px] border-gold/40 pointer-events-none" />
            <div className="absolute -bottom-4 -left-4 w-12 h-12 border-b-[1.5px] border-l-[1.5px] border-gold/40 pointer-events-none" />

            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="aspect-[4/5] w-full max-w-[400px] mx-auto overflow-hidden bg-cream border border-blush/15 shadow-xl relative"
            >
              <img
                // Using the brand logo as an elegant editorial focal point or a stylized design
                src={IMAGES.logo}
                alt="Pretty House Nails Brand Identity - Nicky"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-[3s] hover:scale-102"
              />
              
              {/* Overlay with subtle coordinates/text */}
              <div className="absolute bottom-4 left-4 right-4 bg-espresso/90 backdrop-blur-md p-4 border border-gold/20 text-cream">
                <span className="font-serif italic text-sm text-gold block">
                  "Magia en tus uñas"
                </span>
                <span className="text-[9px] tracking-widest uppercase text-cream/70 font-sans block mt-1">
                  Pretty House Nails · Piura
                </span>
              </div>
            </motion.div>
          </div>

          {/* Column 2: Elegant copy block (7 cols) */}
          <div className="lg:col-span-7">
            
            {/* Eyebrow */}
            <span className="text-[10px] md:text-xs tracking-[0.25em] font-sans font-bold text-gold uppercase mb-3 block">
              QUIÉNES SOMOS
            </span>

            {/* Heading */}
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-espresso tracking-tight leading-tight mb-6">
              Detrás de cada <span className="serif-italic text-rose-deep font-light">detalle</span>.
            </h2>

            <div className="w-12 h-[1.5px] bg-gold mb-6" />

            {/* Introduction paragraph */}
            <p className="text-base font-serif italic text-rose-deep leading-relaxed mb-6">
              "Detrás de Pretty House Nails hay una atención cercana y dedicada a cada detalle. La experiencia de nuestras clientas destaca el cuidado, la calidad de los materiales y la dedicación detrás de cada servicio."
            </p>

            {/* In-depth descriptions without making up facts */}
            <p className="text-sm sm:text-base text-muted-text font-sans font-light leading-relaxed mb-8">
              En Pretty House Nails valoramos tu bienestar y la salud de tus uñas por encima de todo. Creemos que la manicura es un ritual de autoexpresión y amor propio. Por eso, Nicky selecciona personalmente cada esmalte de gel, base protectora y herramienta de esterilización para brindarte un acabado lujoso, seguro y que supere tus expectativas de duración.
            </p>

            {/* Nicky's Professional Commitments */}
            <div className="space-y-4">
              
              <div className="flex gap-4 items-start">
                <div className="w-8 h-8 rounded-full bg-blush/20 flex items-center justify-center text-rose-deep flex-shrink-0 mt-0.5">
                  <Award className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs sm:text-sm font-semibold tracking-wider text-espresso uppercase mb-1">
                    DEDICACIÓN COMPLETA
                  </h4>
                  <p className="text-xs text-muted-text font-sans font-light leading-relaxed">
                    Cada turno en el salón se reserva exclusivamente para ti, asegurando que Nicky trabaje sin prisas para lograr un set de gel milimétrico y perfecto.
                  </p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="w-8 h-8 rounded-full bg-blush/20 flex items-center justify-center text-rose-deep flex-shrink-0 mt-0.5">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs sm:text-sm font-semibold tracking-wider text-espresso uppercase mb-1">
                    MATERIALES DE ALTA GAMA
                  </h4>
                  <p className="text-xs text-muted-text font-sans font-light leading-relaxed">
                    Utilizamos productos libres de componentes nocivos, garantizando brillo duradero de efecto cristal de 7 estrellas sin comprometer la uña.
                  </p>
                </div>
              </div>

            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
