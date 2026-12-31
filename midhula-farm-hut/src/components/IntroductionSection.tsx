"use client";

import { motion } from "framer-motion";
import { Droplets, Sparkles } from "lucide-react";

export function IntroductionSection() {
  return (
    <section
      id="introduction"
      className="relative overflow-hidden bg-[#081c17] py-24 sm:py-32 border-t border-white/10 water-texture"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#04121f]/60 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.2em] text-[#8bf3e6]">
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
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-white/10 bg-[#04121f] shadow-2xl shadow-black/50">
              <img
                src="/images/pond-ref.jpg"
                alt="Natural ornamental fish pond at Midhula Farm Hut in Thrissur"
                className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#04121f]/90 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between rounded-2xl border border-white/10 bg-[#04121f]/75 px-5 py-3.5 backdrop-blur-md">
                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-[#8bf3e6]">
                    Midhula Farm Hut
                  </p>
                  <p className="text-sm font-medium text-[#f0f7f4]">
                    Nooluvally, Thrissur
                  </p>
                </div>
                <Sparkles className="h-5 w-5 text-[#8bf3e6]" />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
