import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronDown, MessageCircle, HelpCircle } from "lucide-react";
import { FAQS, WHATSAPP_LINK } from "../data";

export default function FAQSection() {
  const [openId, setOpenId] = useState<string | null>(null);

  const toggleFaq = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section className="py-20 md:py-28 bg-cream border-t border-blush/10 relative overflow-hidden">
      {/* Editorial detail lines */}
      <div className="absolute top-0 bottom-0 left-12 md:left-24 w-[1px] bg-blush/10 pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        
        {/* Header Block */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-[10px] md:text-xs tracking-[0.25em] font-sans font-bold text-gold uppercase mb-3 block">
            PREGUNTAS FRECUENTES
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-espresso tracking-tight mb-4">
            Resuelve tus <span className="serif-italic text-rose-deep font-light">dudas</span>.
          </h2>
          <div className="w-12 h-[1.5px] bg-gold mx-auto mb-6" />
          <p className="text-sm md:text-base text-muted-text font-sans font-light">
            Todo lo que necesitas saber antes de tu próxima experiencia en Pretty House Nails.
          </p>
        </div>

        {/* Accordions List */}
        <div className="space-y-4 max-w-3xl mx-auto mb-16">
          {FAQS.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                className="bg-background border border-blush/15 overflow-hidden transition-all duration-300"
              >
                {/* Accordion Trigger Header */}
                <button
                  onClick={() => toggleFaq(faq.id)}
                  id={`faq-trigger-${faq.id}`}
                  className="w-full text-left px-6 py-5 md:py-6 flex items-center justify-between gap-4 focus:outline-none group cursor-pointer"
                >
                  <span className="font-serif text-sm sm:text-base text-espresso font-medium group-hover:text-rose-deep transition-colors duration-200">
                    {faq.question}
                  </span>
                  <div
                    className={`w-7 h-7 rounded-full bg-cream border border-blush/10 flex items-center justify-center text-gold transition-transform duration-300 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {/* Accordion Content Block */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                    >
                      <div className="px-6 pb-6 pt-1 text-xs sm:text-sm text-muted-text font-sans font-light leading-relaxed border-t border-blush/5">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Small box helping resolve further doubts */}
        <div className="max-w-xl mx-auto bg-background border border-gold/20 p-6 md:p-8 text-center shadow-sm">
          <HelpCircle className="w-6 h-6 text-gold mx-auto mb-3" />
          <h3 className="font-serif text-base text-espresso font-semibold uppercase mb-2">
            ¿TIENES OTRA PREGUNTA?
          </h3>
          <p className="text-xs text-muted-text font-sans font-light leading-relaxed mb-6">
            Si deseas conocer detalles sobre tarifas específicas, coberturas actuales para servicio a domicilio, o si Nicky tiene un espacio hoy, pregúntanos directamente.
          </p>
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            id="faq-help-whatsapp-btn"
            className="inline-flex items-center gap-2 bg-espresso text-cream hover:bg-rose-deep text-[10px] tracking-widest font-sans font-bold uppercase px-6 py-3.5 transition-colors duration-300"
          >
            <MessageCircle className="w-4.5 h-4.5 fill-current" />
            CONSULTAR POR WHATSAPP
          </a>
        </div>

      </div>
    </section>
  );
}
