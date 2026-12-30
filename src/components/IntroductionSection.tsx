"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Droplets, MapPin, Sparkles } from "lucide-react";

export function IntroductionSection() {
  return (
    <section
      id="introduction"
      className="relative overflow-hidden bg-[#041814] py-24 sm:py-32 water-texture"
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
            <div className="inline-flex items-center gap-2 rounded-full border border-[#2a7b67]/40 bg-[#082620]/80 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.2em] text-[#8fd9c4]">
              <Droplets className="h-3.5 w-3.5" />
              Nooluvally, Thrissur, Kerala
            </div>

            <h2 className="font-serif text-4xl font-medium tracking-tight text-[#f0f7f4] sm:text-5xl leading-[1.12]">
              Rooted in Kerala&apos;s{" "}
              <span className="italic text-[#7fd4bc]">Living Waters</span>
            </h2>

            <p className="text-base leading-relaxed text-[#b7d3ca] sm:text-lg">
              Nestled in the lush greenery of Nooluvally, Thrissur, Midhula Farm
              Hut is a dedicated ornamental fish farm where vibrant aquatic life
              thrives in natural, sun-dappled ponds and carefully tended
              breeding tanks.
            </p>

            <p className="text-base leading-relaxed text-[#9abbb1]">
              From shimmering strains of fancy guppies and hardy platies to
              jewel-toned dwarf shrimp, crayfish, and ornamental cichlids, every
              species is raised with patience, clean mineral-rich water, and a
              deep respect for aquatic ecosystems.
            </p>

            <div className="grid grid-cols-1 gap-4 pt-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-[#1d5446]/60 bg-[#07221c]/70 p-4">
                <p className="font-serif text-2xl font-semibold text-[#8fd9c4]">
                  Farm-Bred
                </p>
                <p className="mt-1 text-xs text-[#9abbb1]">
                  Healthy, acclimated stock
                </p>
              </div>
              <div className="rounded-2xl border border-[#1d5446]/60 bg-[#07221c]/70 p-4">
                <p className="font-serif text-2xl font-semibold text-[#8fd9c4]">
                  Natural
                </p>
                <p className="mt-1 text-xs text-[#9abbb1]">
                  Thrissur freshwater ponds
                </p>
              </div>
              <div className="rounded-2xl border border-[#1d5446]/60 bg-[#07221c]/70 p-4">
                <p className="font-serif text-2xl font-semibold text-[#8fd9c4]">
                  Live Dispatch
                </p>
                <p className="mt-1 text-xs text-[#9abbb1]">
                  Safe oxygenated packing
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="lg:col-span-6 relative"
          >
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-[#246353]/50 bg-[#07221c] shadow-2xl shadow-black/50">
              <Image
                src="/images/pond-ref.jpg"
                alt="Natural ornamental fish pond at Midhula Farm Hut in Thrissur"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#041814]/85 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between rounded-2xl border border-white/10 bg-[#041814]/75 px-5 py-3.5 backdrop-blur-md">
                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-[#7fd4bc]">
                    Midhula Farm Hut
                  </p>
                  <p className="text-sm font-medium text-[#f0f7f4]">
                    Nooluvally, Thrissur
                  </p>
                </div>
                <Sparkles className="h-5 w-5 text-[#7fd4bc]" />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
