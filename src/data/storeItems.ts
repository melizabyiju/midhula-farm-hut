export type Category =
  | "All"
  | "Guppies"
  | "Platies"
  | "Shrimp"
  | "Crayfish"
  | "Cichlids";

export const CATEGORIES: Category[] = [
  "All",
  "Guppies",
  "Platies",
  "Shrimp",
  "Crayfish",
  "Cichlids",
];

export interface StoreItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  category: Exclude<Category, "All">;
  price: number;
  unitLabel: string;
  stockStatus: "In Stock" | "Low Stock";
  specs: {
    temp: string;
    temperament: string;
    care: string;
  };
}

export const STORE_ITEMS: StoreItem[] = [
  {
    id: "fancy-guppies",
    title: "Fancy Guppies",
    subtitle: "Poecilia reticulata",
    description:
      "Vibrant tail patterns and hardy farm-bred bloodlines raised in open-air ponds.",
    image: "/images/guppy-hero.jpg",
    category: "Guppies",
    price: 250,
    unitLabel: "pair",
    stockStatus: "In Stock",
    specs: {
      temp: "22–28°C",
      temperament: "Peaceful",
      care: "Easy",
    },
  },
  {
    id: "colourful-platies",
    title: "Colourful Platies",
    subtitle: "Xiphophorus maculatus",
    description:
      "Peaceful community swimmers in sunset, tuxedo, and coral hues.",
    image: "/images/collection-1.png",
    category: "Platies",
    price: 180,
    unitLabel: "pair",
    stockStatus: "In Stock",
    specs: {
      temp: "20–26°C",
      temperament: "Peaceful",
      care: "Easy",
    },
  },
  {
    id: "dwarf-shrimp",
    title: "Dwarf Shrimp",
    subtitle: "Neocaridina & Caridina",
    description:
      "Jewel-toned freshwater algae grazers suited for planted aquariums.",
    image: "/images/collection-2.png",
    category: "Shrimp",
    price: 320,
    unitLabel: "5 pcs",
    stockStatus: "In Stock",
    specs: {
      temp: "20–26°C",
      temperament: "Peaceful",
      care: "Easy",
    },
  },
  {
    id: "freshwater-crayfish",
    title: "Freshwater Crayfish",
    subtitle: "Procambarus & Cherax",
    description:
      "Blue and tangerine dwarf crayfish with active bottom-dwelling behaviour.",
    image: "/images/collection-3.png",
    category: "Crayfish",
    price: 450,
    unitLabel: "each",
    stockStatus: "Low Stock",
    specs: {
      temp: "21–27°C",
      temperament: "Semi-Peaceful",
      care: "Moderate",
    },
  },
  {
    id: "ornamental-cichlids",
    title: "Ornamental Cichlids",
    subtitle: "Dwarf & Show Strains",
    description:
      "Richly coloured cichlids conditioned for clarity, finnage, and vitality.",
    image: "/images/collection-4.png",
    category: "Cichlids",
    price: 390,
    unitLabel: "pair",
    stockStatus: "In Stock",
    specs: {
      temp: "24–28°C",
      temperament: "Semi-Aggressive",
      care: "Moderate",
    },
  },
  {
    id: "show-guppy-pairs",
    title: "Show Guppy Pairs",
    subtitle: "Selected Breeding Stock",
    description:
      "Hand-picked pairs with balanced dorsal fins and vivid caudal colouration.",
    image: "/images/guppy-showcase.png",
    category: "Guppies",
    price: 490,
    unitLabel: "pair",
    stockStatus: "In Stock",
    specs: {
      temp: "23–28°C",
      temperament: "Peaceful",
      care: "Easy",
    },
  },
];
