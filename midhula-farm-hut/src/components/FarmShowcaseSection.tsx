"use client";

import Image from "next/image";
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
      className="relative bg-[#081c17] py-24 sm:py-32 border-t border-white/10 water-texture"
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
            A closer look at our Thrissur breeding setup, water quality care,
            and live-fish packaging standards.
          </p>
        </motion.div>

        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {SHOWCASE_CARDS.map((card, idx) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.6, delay: idx * 0.08 }}
              className={`group relative min-h-[280px] sm:min-h-[320px] overflow-hidden rounded-3xl border border-white/10 bg-[#04121f] shadow-xl shadow-black/40 transition-colors hover:border-[#8bf3e6]/40 ${card.span}`}
            >
              <Image
                src={card.image}
                alt={card.title}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#04121f]/95 via-[#04121f]/35 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-7">
                <h3 className="font-serif text-2xl font-medium text-[#f0f7f4]">
                  {card.title}
                </h3>
                <p className="mt-1.5 max-w-lg text-sm text-[#9abbb1]">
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
