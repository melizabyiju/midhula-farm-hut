"use client";

import { motion } from "framer-motion";

const SHOWCASE_CARDS = [
  {
    title: "Open-Air Farm Grounds",
    caption:
      "Sunlit ponds and shaded breeding bays in Nooluvally, Thrissur.",
    image: "/images/farm-overview.jpg",
    span: "lg:col-span-2",
  },
  {
    title: "Dedicated Breeding Tanks",
    caption:
      "Clean, aerated tanks for selective guppy, platy, and cichlid rearing.",
    image: "/images/farm-tanks.png",
    span: "lg:col-span-1",
  },
  {
    title: "Oxygenated Live Packing",
    caption:
      "Double-sealed, pure-oxygen bags prepared for stress-free transit.",
    image: "/images/packaging-1.png",
    span: "lg:col-span-1",
  },
  {
    title: "Safe Dispatch & Care",
    caption:
      "Insulated, cushioned boxes so every fish arrives lively and healthy.",
    image: "/images/packaging-2.png",
    span: "lg:col-span-2",
  },
];

export function FarmShowcaseSection() {
  return (
    <section
      id="farm-showcase"
      className="relative bg-[#081c17] py-16 sm:py-24 lg:py-32 border-t border-white/10 water-texture"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65 }}
          className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between"
        >
          <div className="max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-[0.24em] text-[#8bf3e6]">
              Farm Showcase
            </p>
            <h2 className="mt-3 font-serif text-4xl font-medium tracking-tight text-[#f0f7f4] sm:text-5xl">
              From Our Ponds{" "}
              <span className="italic text-[#7fd4bc]">to Your Tank</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#9abbb1] sm:text-base">
            Our Thrissur ponds, breeding tanks, and live-fish packing setup.
          </p>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:mt-14 sm:gap-6 lg:grid-cols-3">
          {SHOWCASE_CARDS.map((card, idx) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.6, delay: idx * 0.08 }}
              className={`glass-panel aquatic-glow-hover group relative min-h-[300px] sm:min-h-[340px] overflow-hidden rounded-3xl hover:-translate-y-1 ${card.span}`}
            >
              <img
                src={card.image}
                alt={card.title}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#04121f]/90 via-[#04121f]/25 to-transparent" />
              <div className="glass-panel absolute bottom-4 left-4 right-4 rounded-2xl p-4 transition-transform duration-500 group-hover:-translate-y-0.5 sm:bottom-5 sm:left-5 sm:right-5 sm:p-6">
                <h3 className="font-serif text-xl font-medium text-[#f0f7f4] sm:text-2xl">
                  {card.title}
                </h3>
                <p className="mt-1 max-w-lg text-xs leading-relaxed text-[#9abbb1] sm:mt-1.5 sm:text-sm">
                  {card.caption}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
