"use client";

import { useState } from "react";
import { motion } from "framer-motion";

type Category = "All" | "Guppies" | "Platies" | "Shrimp" | "Crayfish" | "Cichlids";

const CATEGORIES: Category[] = [
  "All",
  "Guppies",
  "Platies",
  "Shrimp",
  "Crayfish",
  "Cichlids",
];

interface CollectionItem {
  title: string;
  subtitle: string;
  description: string;
  image: string;
  category: Exclude<Category, "All">;
}

const COLLECTION_ITEMS: CollectionItem[] = [
  {
    title: "Fancy Guppies",
    subtitle: "Poecilia reticulata",
    description:
      "Vibrant tail patterns, metallic bodies, and hardy farm-bred bloodlines raised in open-air ponds.",
    image: "/images/guppy-hero.jpg",
    category: "Guppies",
  },
  {
    title: "Colourful Platies",
    subtitle: "Xiphophorus maculatus",
    description:
      "Peaceful, active community swimmers in sunset, tuxedo, and coral hues.",
    image: "/images/collection-1.png",
    category: "Platies",
  },
  {
    title: "Dwarf Shrimp",
    subtitle: "Neocaridina & Caridina",
    description:
      "Jewel-toned freshwater algae grazers that bring planted aquariums to life.",
    image: "/images/collection-2.png",
    category: "Shrimp",
  },
  {
    title: "Freshwater Crayfish",
    subtitle: "Procambarus & Cherax",
    description:
      "Striking blue and tangerine dwarf crayfish with fascinating bottom-dwelling behaviour.",
    image: "/images/collection-3.png",
    category: "Crayfish",
  },
  {
    title: "Ornamental Cichlids",
    subtitle: "Dwarf & Show Strains",
    description:
      "Expressive, richly coloured cichlids conditioned for clarity, finnage, and vitality.",
    image: "/images/collection-4.png",
    category: "Cichlids",
  },
  {
    title: "Show Guppy Pairs",
    subtitle: "Selected Breeding Stock",
    description:
      "Hand-picked pairs with balanced dorsal fins and vivid caudal colouration.",
    image: "/images/guppy-showcase.png",
    category: "Guppies",
  },
];

export function CollectionSection() {
  const [activeCategory, setActiveCategory] = useState<Category>("All");

  const filteredItems =
    activeCategory === "All"
      ? COLLECTION_ITEMS
      : COLLECTION_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <section
      id="collection"
      className="relative overflow-hidden bg-[#04121f] py-16 sm:py-24 lg:py-32 border-t border-white/10"
    >
      {/* Subtle ambient aquatic glow for layered depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 left-1/2 -z-0 h-[420px] w-[780px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.09)_0%,rgba(139,243,230,0.05)_45%,transparent_72%)] blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65 }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="text-xs font-medium uppercase tracking-[0.24em] text-[#8bf3e6]">
            Our Collection
          </p>
          <h2 className="mt-3 font-serif text-4xl font-medium tracking-tight text-[#f0f7f4] sm:text-5xl">
            Curated Aquatic{" "}
            <span className="italic text-[#7fd4bc]">Companions</span>
          </h2>
          <p className="mt-4 text-base text-[#9abbb1] sm:text-lg">
            Farm-bred ornamental fish and freshwater invertebrates raised in
            Thrissur.
          </p>
        </motion.div>

        {/* Category filter pills */}
        <div className="mt-10">
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`relative rounded-full px-5 py-2.5 text-xs font-medium tracking-wide transition-colors duration-300 cursor-pointer active:scale-95 ${
                    isActive
                      ? "border border-transparent text-[#04121f]"
                      : "glass-pill text-[#9abbb1] hover:border-[#8bf3e6]/45 hover:text-[#f0f7f4]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="collection-active-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute inset-0 -z-0 rounded-full bg-gradient-to-r from-[#7fd4bc] to-[#8bf3e6] shadow-[0_0_22px_rgba(139,243,230,0.35)]"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:mt-10 sm:grid-cols-2 sm:gap-7 lg:grid-cols-3">
          {filteredItems.map((item, idx) => (
            <motion.article
              key={item.title}
              layout
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.05 }}
              className="glass-panel aquatic-glow-hover group relative flex flex-col overflow-hidden rounded-3xl hover:-translate-y-1.5"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-[#04121f]">
                <img
                  src={item.image}
                  alt={`${item.title} (${item.subtitle}) - Midhula Farm Hut Thrissur`}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#061817] via-[#04121f]/15 to-transparent opacity-85" />
                <span className="glass-pill pointer-events-none absolute top-4 left-4 rounded-full px-3.5 py-1 text-[11px] font-medium tracking-wider uppercase text-[#8bf3e6]/95">
                  {item.category}
                </span>
              </div>

              <div className="relative flex flex-1 flex-col justify-between p-5 sm:p-6">
                <div>
                  <p className="text-xs italic tracking-wide text-[#8bf3e6]/85">
                    {item.subtitle}
                  </p>
                  <h3 className="mt-1 font-serif text-2xl font-medium text-[#f0f7f4] transition-colors duration-300 group-hover:text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#9abbb1]">
                    {item.description}
                  </p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
