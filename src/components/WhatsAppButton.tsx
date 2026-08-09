import { motion } from "motion/react";
import { MessageCircle } from "lucide-react";
import { BRAND_PHONE_DISPLAY, WHATSAPP_LINK } from "../data";

export default function WhatsAppButton() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 1.5, duration: 0.5 }}
      className="fixed bottom-6 right-6 z-40"
    >
      <a
        href={WHATSAPP_LINK}
        target="_blank"
        rel="noopener noreferrer"
        id="floating-whatsapp-btn"
        className="flex items-center gap-2 bg-espresso hover:bg-rose-deep text-cream hover:text-cream px-4 sm:px-5 py-3 sm:py-3.5 shadow-2xl transition-all duration-300 border border-gold/20 rounded-none group"
      >
        {/* Pulsing Green Indicator Dot */}
        <span className="relative flex h-2.5 w-2.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
        </span>
        
        {/* Icon */}
        <MessageCircle className="w-4.5 h-4.5 fill-current text-gold group-hover:text-cream transition-colors duration-300" />
        
        {/* Label (uppercase) */}
        <span className="text-[10px] sm:text-xs tracking-widest font-sans font-extrabold uppercase whitespace-nowrap">
          RESERVAR
        </span>
      </a>
    </motion.div>
  );
}
