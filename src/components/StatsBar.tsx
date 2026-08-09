import { motion } from "motion/react";
import { STATS } from "../data";

export default function StatsBar() {
  return (
    <section className="bg-cream border-y border-blush/20 py-10 md:py-14 relative z-20">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-0">
          {STATS.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: idx * 0.12 }}
              className="flex flex-col items-center text-center px-4 relative"
            >
              {/* Vertical editorial divider, except for first item or in mobile (every 2nd in mobile) */}
              {idx > 0 && (
                <div className="hidden md:block absolute left-0 top-1 bottom-1 w-[1px] bg-blush/25" />
              )}
              {idx % 2 !== 0 && (
                <div className="block md:hidden absolute left-0 top-2 bottom-2 w-[1px] bg-blush/25" />
              )}

              {/* Stat Big Number */}
              <span className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-rose-deep tracking-tight mb-2">
                {stat.value}
              </span>

              {/* Label */}
              <span className="text-[10px] md:text-xs tracking-[0.2em] font-sans font-bold text-espresso uppercase mb-1">
                {stat.label}
              </span>

              {/* Sub-detail */}
              <span className="text-[10px] sm:text-xs text-muted-text font-sans font-light max-w-[200px] leading-relaxed">
                {stat.detail}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
