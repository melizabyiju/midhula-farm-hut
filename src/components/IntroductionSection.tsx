"use client";

import { motion } from "framer-motion";
import { Droplets } from "lucide-react";

export function IntroductionSection() {
  return (
    <section
      id="introduction"
      className="relative overflow-hidden bg-[#081c17] py-16 sm:py-24 lg:py-32 border-t border-white/10 water-texture"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="glass-pill inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium uppercase tracking-[0.2em] text-[#8bf3e6] shadow-[0_0_24px_rgba(139,243,230,0.12)]">
              <Droplets className="h-3.5 w-3.5" />
              Nooluvally, Thrissur, Kerala
            </div>

            <h2 className="font-serif text-4xl font-medium tracking-tight text-[#f0f7f4] sm:text-5xl leading-[1.12]">
              Rooted in Kerala&apos;s{" "}
              <span className="italic text-[#7fd4bc]">Living Waters</span>
            </h2>

            <p className="text-base leading-relaxed text-[#9abbb1] sm:text-lg">
              Nestled in Nooluvally, Thrissur, Midhula Farm Hut raises vibrant
              guppies, platies, dwarf shrimp, crayfish, and ornamental cichlids
              in natural freshwater ponds and dedicated breeding tanks.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="lg:col-span-6 relative"
          >
            {/* Soft blue-aqua ambient aura for layered depth */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-4 -z-0 rounded-[2.5rem] bg-[radial-gradient(circle_at_70%_30%,rgba(56,189,248,0.14),transparent_60%),radial-gradient(circle_at_25%_80%,rgba(139,243,230,0.12),transparent_55%)] blur-2xl"
            />
            <div className="glass-panel aquatic-glow-hover group relative z-10 aspect-[4/5] overflow-hidden rounded-3xl">
              <img
                src="/images/pond-ref.jpg"
                alt="Natural ornamental fish pond at Midhula Farm Hut in Thrissur"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#04121f]/90 via-[#04121f]/15 to-transparent" />
              <div className="glass-panel absolute bottom-4 left-4 right-4 flex items-center justify-between rounded-2xl px-4 py-3 transition-transform duration-500 group-hover:-translate-y-0.5 sm:bottom-5 sm:left-5 sm:right-5 sm:px-5 sm:py-3.5">
                <div>
                  <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#8bf3e6]">
                    Midhula Farm Hut
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-[#f0f7f4]">
                    Nooluvally, Thrissur
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
