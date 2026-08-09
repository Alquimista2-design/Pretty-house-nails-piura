import { motion } from "motion/react";
import { Sparkles, Heart, Feather, Shield } from "lucide-react";

interface Pillar {
  number: string;
  title: string;
  description: string;
  icon: any;
}

const PILLARS: Pillar[] = [
  {
    number: "01",
    title: "CUIDADO",
    description: "Tratamos tus manos y pies con delicadeza absoluta. La salud de tu uña natural es siempre nuestra prioridad antes del esmaltado.",
    icon: Feather
  },
  {
    number: "02",
    title: "DETALLE",
    description: "Cada cutícula recortada, cada capa de gel y cada pincelada de nail-art se realiza de forma minuciosa, buscando la simetría y brillo perfectos.",
    icon: Sparkles
  },
  {
    number: "03",
    title: "CALIDAD",
    description: "Seleccionamos exclusivamente marcas profesionales de primer nivel. Materiales hipoalergénicos de alta adherencia y larga duración.",
    icon: Shield
  },
  {
    number: "04",
    title: "CONFIANZA",
    description: "7 años de experiencia construyendo lazos fuertes con nuestras clientas. Un espacio de confianza mutua para conversar o desconectar del estrés.",
    icon: Heart
  }
];

export default function SalonExperience() {
  return (
    <section className="py-20 md:py-28 bg-cream border-y border-blush/10 relative overflow-hidden">
      {/* Decorative center detail */}
      <div className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-[1px] bg-blush/15 pointer-events-none hidden lg:block" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Header Block */}
        <div className="text-center max-w-2xl mx-auto mb-16 md:mb-20">
          <span className="text-[10px] md:text-xs tracking-[0.25em] font-sans font-bold text-gold uppercase mb-3 block">
            NUESTRO COMPROMISO
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-espresso tracking-tight mb-4">
            La experiencia <span className="serif-italic text-rose-deep font-light">Pretty House</span>.
          </h2>
          <div className="w-12 h-[1.5px] bg-gold mx-auto mb-6" />
          <p className="text-sm md:text-base text-muted-text font-sans font-light leading-relaxed">
            Hacerse las uñas es un regalo de cuidado personal. Conoce los pilares que definen cada set creado por Nicky en Piura.
          </p>
        </div>

        {/* Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {PILLARS.map((pillar, idx) => {
            const IconComponent = pillar.icon;
            return (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.7, delay: idx * 0.12 }}
                className="flex flex-col items-center text-center p-6 bg-background border border-blush/10 hover:border-gold/30 transition-all duration-300 relative group"
              >
                {/* Floating Number Label */}
                <span className="font-serif text-sm tracking-widest text-gold/60 font-light block mb-4">
                  {pillar.number}
                </span>

                {/* Styled Circle Icon */}
                <div className="w-12 h-12 rounded-full bg-cream border border-blush/10 flex items-center justify-center text-rose-deep mb-6 group-hover:scale-110 transition-transform duration-300">
                  <IconComponent className="w-5.5 h-5.5 text-rose-deep" />
                </div>

                {/* Pillar Title */}
                <h3 className="font-serif text-base tracking-widest text-espresso font-semibold uppercase mb-3">
                  {pillar.title}
                </h3>

                {/* Description */}
                <p className="text-xs sm:text-sm text-muted-text font-sans font-light leading-relaxed">
                  {pillar.description}
                </p>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
