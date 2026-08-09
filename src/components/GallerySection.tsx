import { motion } from "motion/react";
import { Instagram, ArrowUpRight, Camera } from "lucide-react";
import { GALLERY, BRAND_INSTAGRAM_URL } from "../data";

export default function GallerySection() {
  return (
    <section id="galeria" className="py-20 md:py-28 bg-background relative overflow-hidden">
      {/* Decorative text watermark */}
      <div className="absolute left-4 top-1/2 -rotate-90 origin-left text-[9px] tracking-[0.4em] uppercase text-gold/20 font-sans hidden lg:block">
        PRETTY HOUSE NAILS · INSTAGRAM EXCLUSIVE
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Title Block */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 md:mb-16">
          <div className="max-w-md">
            <span className="text-[10px] md:text-xs tracking-[0.25em] font-sans font-bold text-gold uppercase mb-3 block">
              DISEÑO & ARTE DE UÑAS
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-espresso tracking-tight">
              Tu próxima <span className="serif-italic text-rose-deep font-light">inspiración</span>.
            </h2>
          </div>
          
          <div className="mt-4 md:mt-0">
            <p className="text-xs sm:text-sm text-muted-text font-sans font-light max-w-xs leading-relaxed md:text-right">
              Cada set es una obra de arte diseñada a medida para expresar tu personalidad y poder interior.
            </p>
          </div>
        </div>

        {/* Editorial Grid (Responsive grid with column-count or custom layout) */}
        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          {GALLERY.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, delay: idx * 0.1 }}
              className="break-inside-avoid relative overflow-hidden bg-cream border border-blush/10 shadow-md group cursor-pointer"
            >
              {/* Image Frame */}
              <div className={`${item.aspectClass} w-full overflow-hidden relative`}>
                <img
                  src={item.image}
                  alt={item.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />

                {/* Micro-Overlay & Custom Cursor Interaction on Hover */}
                <div className="absolute inset-0 bg-espresso/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                  <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    <span className="text-[9px] tracking-[0.25em] text-cream/70 font-sans block uppercase mb-1">
                      {item.subtitle || "Pretty House Nails"}
                    </span>
                    <h3 className="font-serif text-base text-cream font-medium tracking-wide">
                      {item.title}
                    </h3>
                  </div>
                  
                  {/* Small icon indicating view/action */}
                  <div className="absolute top-4 right-4 w-8 h-8 rounded-full bg-cream/15 backdrop-blur-md flex items-center justify-center text-cream">
                    <Camera className="w-4 h-4" />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Call to Action to Instagram */}
        <div className="mt-16 text-center">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="inline-block"
          >
            <a
              href={BRAND_INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              id="instagram-gallery-cta"
              className="inline-flex items-center gap-3 bg-cream border border-espresso text-espresso hover:bg-espresso hover:text-cream text-xs font-sans font-bold tracking-widest uppercase px-10 py-5 transition-all duration-300"
            >
              <Instagram className="w-4 h-4" />
              VER MÁS EN INSTAGRAM
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </motion.div>
          <span className="block mt-4 text-[10px] tracking-widest text-muted-text font-sans uppercase">
            @nailsprettyhouse
          </span>
        </div>

      </div>
    </section>
  );
}
