"use client";

import { useState } from "react";
import Image from "next/image";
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
      className="relative bg-[#04121f] py-24 sm:py-32 border-t border-white/10"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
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
            Every fish and invertebrate at Midhula Farm Hut is raised for
            colour, resilience, and peaceful coexistence in your home aquarium.
          </p>
        </motion.div>

        {/* Horizontal scrollable category filter pills */}
        <div className="mt-10 -mx-6 px-6 overflow-x-auto sm:mx-0 sm:px-0">
          <div className="flex items-center justify-start sm:justify-center gap-2.5 min-w-max pb-2">
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-full px-5 py-2.5 text-xs font-medium tracking-wide transition-all cursor-pointer ${
                    isActive
                      ? "bg-[#7fd4bc] text-[#04121f] shadow-md shadow-[#7fd4bc]/20"
                      : "border border-white/10 bg-[#081c17]/75 text-[#9abbb1] backdrop-blur-md hover:border-[#8bf3e6]/40 hover:text-[#f0f7f4]"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((item, idx) => (
            <motion.article
              key={item.title}
              layout
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.05 }}
              className="group relative flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#081c17]/70 backdrop-blur-md shadow-xl shadow-black/35 transition-colors hover:border-[#8bf3e6]/40"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-[#04121f]">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#081c17] via-transparent to-transparent opacity-80" />
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <p className="text-xs italic text-[#8bf3e6]/85">
                    {item.subtitle}
                  </p>
                  <h3 className="mt-1 font-serif text-2xl font-medium text-[#f0f7f4]">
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
