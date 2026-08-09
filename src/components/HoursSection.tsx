import { Clock, MessageCircle, AlertCircle } from "lucide-react";
import { WHATSAPP_LINK } from "../data";

export default function HoursSection() {
  return (
    <section className="py-20 bg-background border-t border-blush/10 relative overflow-hidden">
      {/* Decorative lines */}
      <div className="absolute top-0 bottom-0 left-12 w-[1px] bg-blush/5 pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <div className="bg-cream border border-blush/15 p-8 md:p-12 relative overflow-hidden shadow-sm">
          {/* Top border highlight */}
          <div className="absolute top-0 left-0 right-0 h-[3px] bg-gold" />

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center">
            
            {/* Left: Text copy (7 columns) */}
            <div className="md:col-span-7">
              {/* Icon / Label */}
              <div className="flex items-center gap-2 mb-4">
                <Clock className="w-5 h-5 text-gold" />
                <span className="text-[10px] sm:text-xs tracking-[0.25em] font-sans font-bold text-gold uppercase">
                  HORARIOS DE ATENCIÓN
                </span>
              </div>

              {/* Heading */}
              <h3 className="font-serif text-2xl sm:text-3xl text-espresso font-normal tracking-tight mb-4">
                Consulta nuestros horarios actuales antes de reservar.
              </h3>

              {/* Informative caution block */}
              <p className="text-xs sm:text-sm text-muted-text font-sans font-light leading-relaxed mb-6">
                Para asegurarte el mejor espacio y atención exclusiva, Nicky gestiona los turnos de manera personalizada. Las reservas se agendan según disponibilidad diaria de lunes a sábado.
              </p>

              {/* CTA link to WhatsApp */}
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                id="hours-whatsapp-cta-btn"
                className="inline-flex items-center gap-2 bg-espresso text-cream hover:bg-rose-deep text-xs font-sans font-bold tracking-widest uppercase px-6 py-3.5 transition-colors duration-300"
              >
                <MessageCircle className="w-4 h-4 fill-current" />
                CONSULTAR DISPONIBILIDAD →
              </a>
            </div>

            {/* Right: Clean placeholder grid that is ready for easy scheduling edit (5 columns) */}
            <div className="md:col-span-5 bg-background border border-blush/10 p-6 md:p-8">
              <div className="flex items-center gap-2 mb-4 text-[10px] tracking-wider text-rose-deep font-bold uppercase">
                <AlertCircle className="w-4 h-4" />
                <span>INFORMACIÓN VERIFICADA</span>
              </div>

              <div className="space-y-3 font-sans text-xs sm:text-sm">
                
                {/* Verified Monday opener */}
                <div className="flex justify-between items-center pb-2 border-b border-blush/5">
                  <span className="font-semibold text-espresso">LUNES</span>
                  <span className="text-rose-deep font-semibold bg-blush/20 px-2 py-0.5 text-[11px]">
                    Desde 10:30 AM
                  </span>
                </div>

                {/* Tuesday placeholder */}
                <div className="flex justify-between items-center pb-2 border-b border-blush/5 text-muted-text/75">
                  <span>MARTES a SÁBADO</span>
                  <span className="text-[11px] italic font-light">Bajo Cita Programada</span>
                </div>

                {/* Sunday placeholder */}
                <div className="flex justify-between items-center text-muted-text/75">
                  <span>DOMINGO</span>
                  <span className="text-[11px] italic font-light">Cerrado / Consultar</span>
                </div>

              </div>

              <div className="mt-6 bg-cream/60 border-l-2 border-gold p-3 text-[10px] text-muted-text font-sans leading-relaxed">
                *Los horarios pueden variar según feriados o agenda de servicio a domicilio. Confirma tu turno directamente por WhatsApp.
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
