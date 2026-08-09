import { motion } from "motion/react";
import { Star, MessageSquareQuote } from "lucide-react";
import { TESTIMONIALS } from "../data";

export default function TestimonialsSection() {
  return (
    <section id="testimonios" className="py-20 md:py-28 bg-background relative overflow-hidden">
      {/* Decorative details */}
      <div className="absolute left-1/4 top-0 w-[1px] h-20 bg-blush/20" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Header Block with Stars Summary */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-[10px] md:text-xs tracking-[0.25em] font-sans font-bold text-gold uppercase mb-3 block">
            LO DICEN ELLAS
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-espresso tracking-tight mb-4">
            Testimonios <span className="serif-italic text-rose-deep font-light">reales</span>.
          </h2>
          <div className="w-12 h-[1.5px] bg-gold mx-auto mb-6" />

          {/* Core Star summary */}
          <div className="bg-cream border border-blush/10 inline-flex flex-col sm:flex-row items-center gap-4 px-6 py-4 mt-2 shadow-sm">
            <div className="flex gap-1">
              {[1, 2, 3, 4, 5].map((s) => (
                <Star key={s} className="w-4 h-4 fill-gold text-gold" />
              ))}
            </div>
            <div className="h-4 w-[1px] bg-blush/30 hidden sm:block" />
            <span className="font-serif text-sm text-espresso font-medium">
              4.8 / 5 Calificación Promedio
            </span>
            <div className="h-4 w-[1px] bg-blush/30 hidden sm:block" />
            <span className="text-xs text-muted-text font-sans">
              Basado en 14 reseñas
            </span>
          </div>
        </div>

        {/* Testimonials Grid/Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {TESTIMONIALS.map((testimonial, idx) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: idx * 0.12 }}
              className="bg-cream border border-blush/15 p-8 md:p-10 flex flex-col justify-between shadow-sm relative group"
            >
              {/* Giant quote decorator icon */}
              <div className="absolute right-6 top-6 opacity-5 group-hover:opacity-10 transition-opacity duration-300">
                <MessageSquareQuote className="w-12 h-12 text-espresso" />
              </div>

              <div>
                {/* Stars */}
                <div className="flex gap-1 mb-6">
                  {Array.from({ length: testimonial.stars }).map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-rose-deep text-rose-deep" />
                  ))}
                </div>

                {/* Testimonial Quote Text */}
                <p className="text-xs sm:text-sm md:text-base text-espresso/90 font-sans font-light leading-relaxed italic mb-8">
                  "{testimonial.text}"
                </p>
              </div>

              {/* Author Info */}
              <div className="pt-4 border-t border-blush/10 flex items-center justify-between">
                <div>
                  <span className="font-serif text-sm text-espresso font-semibold tracking-wide block">
                    {testimonial.author}
                  </span>
                  <span className="text-[9px] tracking-wider text-muted-text font-sans block mt-0.5 uppercase">
                    Cliente Pretty House Nails
                  </span>
                </div>
                <span className="text-[10px] bg-blush/20 text-rose-deep px-2.5 py-1 text-center font-sans font-medium rounded-none">
                  {testimonial.tag}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Brand note bottom */}
        <div className="mt-12 text-center text-xs text-muted-text max-w-md mx-auto font-sans font-light leading-relaxed">
          Nuestra mayor satisfacción es ver salir a nuestras clientas sintiéndose poderosas y contentas con la dedicación que Nicky pone en cada esmaltado.
        </div>

      </div>
    </section>
  );
}
