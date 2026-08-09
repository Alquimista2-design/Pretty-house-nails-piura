import { motion } from "motion/react";
import { Sparkles } from "lucide-react";
import { IMAGES } from "../data";

export default function ExperienceSection() {
  return (
    <section className="py-20 md:py-28 bg-cream border-y border-blush/10 relative overflow-hidden">
      {/* Oversized background graphic "07" */}
      <div className="absolute -left-12 -bottom-20 select-none pointer-events-none opacity-[0.03]">
        <span className="font-serif text-[350px] sm:text-[450px] lg:text-[600px] leading-none font-bold text-espresso">
          07
        </span>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Column 1: Left Text Block (6 cols) */}
          <div className="lg:col-span-6">
            
            {/* Tag/Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-blush/15 border border-blush/25 mb-6">
              <Sparkles className="w-3.5 h-3.5 text-rose-deep" />
              <span className="text-[10px] tracking-widest font-sans font-bold text-rose-deep uppercase">
                ESTÉTICA PROFESIONAL EN PIURA
              </span>
            </div>

            {/* Accent numbers */}
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal text-espresso leading-tight mb-6">
              7 <span className="serif-italic text-rose-deep font-light">años</span> creando momentos.
            </h2>

            {/* Core experience claim */}
            <p className="text-base sm:text-lg font-serif italic text-rose-deep leading-relaxed mb-6">
              "Contamos con 7 años de experiencia en la aplicación de esmaltado efecto gel de larga duración en manos y pies."
            </p>

            {/* Deep text */}
            <p className="text-sm sm:text-base text-muted-text font-sans font-light leading-relaxed mb-6">
              Durante siete años hemos perfeccionado el arte del esmaltado y el cuidado minucioso de manos y pies en Piura. Nuestra pasión por la excelencia nos impulsa a seleccionar solo los materiales de esmalte de gel más avanzados, seguros y duraderos del mercado de belleza internacional.
            </p>

            <p className="text-sm sm:text-base text-muted-text font-sans font-light leading-relaxed">
              Cada cliente que pasa por Pretty House Nails recibe una atención dedicada e individualizada de Nicky, garantizando una adherencia perfecta del gel, brillo de cristal de larga duración y diseños que respetan y realzan la salud de tus uñas naturales.
            </p>

          </div>

          {/* Column 2: Right Editorial Image block (6 cols) */}
          <div className="lg:col-span-6 relative">
            <div className="absolute top-1/2 -right-8 w-24 h-24 rounded-full bg-blush/10 pointer-events-none" />
            
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 15 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="aspect-square w-full max-w-[480px] mx-auto overflow-hidden bg-background border border-blush/10 shadow-lg relative"
            >
              <img
                src={IMAGES.pedicure}
                alt="Detalle de pedicure efecto gel en Pretty House Nails"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-[3s] hover:scale-105"
              />
              
              {/* Overlapping fine card badge */}
              <div className="absolute top-6 left-6 bg-espresso text-cream p-4 border border-blush/10 max-w-[160px] shadow-lg">
                <span className="font-serif text-3xl font-light text-gold block leading-none mb-1">
                  7
                </span>
                <span className="text-[9px] tracking-widest font-sans font-bold uppercase text-cream/90 block">
                  AÑOS DE MAESTRÍA EN ESMALTES
                </span>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
