"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Minus, Plus, Search, ShoppingCart } from "lucide-react";
import {
  CATEGORIES,
  STORE_ITEMS,
  type Category,
  type StoreItem,
} from "@/data/storeItems";
import {
  CartDrawer,
  ProductQuickViewModal,
  type CartItem,
} from "@/components/StoreModals";

export function CollectionSection() {
  const [activeCategory, setActiveCategory] = useState<Category>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [inStockOnly, setInStockOnly] = useState(false);

  const [cardQuantities, setCardQuantities] = useState<Record<string, number>>({});
  const [justAddedId, setJustAddedId] = useState<string | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [quickViewItem, setQuickViewItem] = useState<StoreItem | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return STORE_ITEMS.filter((item) => {
      if (activeCategory !== "All" && item.category !== activeCategory) {
        return false;
      }
      if (inStockOnly && item.stockStatus !== "In Stock") {
        return false;
      }
      if (
        q &&
        !item.title.toLowerCase().includes(q) &&
        !item.subtitle.toLowerCase().includes(q) &&
        !item.category.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [activeCategory, inStockOnly, searchQuery]);

  const totalCartCount = cart.reduce((sum, i) => sum + i.quantity, 0);
  const totalCartAmount = cart.reduce((sum, i) => sum + i.price * i.quantity, 0);

  const getCardQty = (id: string) => cardQuantities[id] ?? 1;

  const setCardQty = (id: string, next: number) => {
    setCardQuantities((prev) => ({
      ...prev,
      [id]: Math.max(1, Math.min(20, next)),
    }));
  };

  const handleAddToCart = (
    item: StoreItem,
    quantity: number,
    openCart = false
  ) => {
    setCart((prev) => {
      const existingIdx = prev.findIndex((entry) => entry.itemId === item.id);
      if (existingIdx > -1) {
        return prev.map((entry, idx) =>
          idx === existingIdx
            ? { ...entry, quantity: entry.quantity + quantity }
            : entry
        );
      }
      return [
        ...prev,
        {
          itemId: item.id,
          title: item.title,
          image: item.image,
          unitLabel: item.unitLabel,
          price: item.price,
          quantity,
        },
      ];
    });

    setJustAddedId(item.id);
    setTimeout(() => {
      setJustAddedId((curr) => (curr === item.id ? null : curr));
    }, 1200);

    if (openCart) {
      setIsCartOpen(true);
    }
  };

  const handleUpdateCartQty = (itemId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((entry) =>
          entry.itemId === itemId
            ? { ...entry, quantity: entry.quantity + delta }
            : entry
        )
        .filter((entry) => entry.quantity > 0)
    );
  };

  const handleRemoveCartItem = (itemId: string) => {
    setCart((prev) => prev.filter((entry) => entry.itemId !== itemId));
  };

  return (
    <section
      id="collection"
      className="relative overflow-hidden bg-[#081c17] water-texture py-16 sm:py-24 lg:py-28 border-t border-white/10"
    >
      {/* Underwater sunlight rays & water-surface shimmer */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[360px] bg-[radial-gradient(ellipse_46%_26%_at_50%_0%,rgba(220,252,245,0.34)_0%,rgba(139,243,230,0.14)_42%,transparent_78%)]"
      />
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 700"
        preserveAspectRatio="xMidYMin slice"
        className="pointer-events-none absolute inset-x-0 top-0 h-[660px] w-full mix-blend-screen opacity-80"
        style={{
          WebkitMaskImage:
            "linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,0.6) 45%, transparent 100%)",
          maskImage:
            "linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,0.6) 45%, transparent 100%)",
        }}
      >
        <defs>
          <filter id="water-sunray-blur" x="-15%" y="-15%" width="130%" height="130%">
            <feGaussianBlur stdDeviation="14" />
          </filter>
          <filter id="water-sunray-crisp" x="-10%" y="-10%" width="120%" height="120%">
            <feGaussianBlur stdDeviation="5" />
          </filter>
          <linearGradient id="ray-fade" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#d8fff6" stopOpacity="0.48" />
            <stop offset="45%" stopColor="#8bf3e6" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#7fd4bc" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="ray-fade-soft" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ccfbf1" stopOpacity="0.28" />
            <stop offset="55%" stopColor="#7fd4bc" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#7fd4bc" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Soft wide underwater light shafts */}
        <g filter="url(#water-sunray-blur)">
          <polygon points="650,-20 710,-20 320,700 110,700" fill="url(#ray-fade-soft)" />
          <polygon points="690,-20 755,-20 620,700 440,700" fill="url(#ray-fade-soft)" />
          <polygon points="725,-20 795,-20 960,700 760,700" fill="url(#ray-fade-soft)" />
          <polygon points="760,-20 820,-20 1320,700 1120,700" fill="url(#ray-fade-soft)" />
        </g>

        {/* Crisper inner sunbeams piercing into the water */}
        <g filter="url(#water-sunray-crisp)">
          <polygon points="675,-15 692,-15 410,680 355,680" fill="url(#ray-fade)" />
          <polygon points="702,-15 724,-15 615,680 545,680" fill="url(#ray-fade)" />
          <polygon points="718,-15 734,-15 745,680 695,680" fill="url(#ray-fade)" />
          <polygon points="742,-15 764,-15 920,680 845,680" fill="url(#ray-fade)" />
          <polygon points="768,-15 786,-15 1175,680 1110,680" fill="url(#ray-fade)" />
        </g>
      </svg>

      <div className="relative z-10 mx-auto max-w-6xl px-6 lg:px-8">
        {/* Header + Cart trigger */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65 }}
          className="flex flex-col items-center justify-between gap-6 md:flex-row md:items-end"
        >
          <div className="max-w-2xl text-center md:text-left">
            <p className="text-xs font-medium uppercase tracking-[0.24em] text-[#8bf3e6]">
              Our Collection
            </p>
            <h2 className="mt-3 font-serif text-4xl font-medium tracking-tight text-[#f0f7f4] sm:text-5xl">
              Curated Aquatic{" "}
              <span className="italic text-[#7fd4bc]">Companions</span>
            </h2>
            <p className="mt-3 text-base text-[#9abbb1] sm:text-lg">
              Farm-bred ornamental fish and freshwater invertebrates raised in
              Thrissur.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            className="inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-gradient-to-r from-[#6fc4ad] to-[#7bdcd0] px-5 py-3 text-xs font-semibold tracking-wide text-[#081c17] shadow-[0_0_12px_rgba(139,243,230,0.14)] transition-transform hover:scale-[1.02] active:scale-95"
          >
            <ShoppingCart className="h-4 w-4" />
            <span>
              Cart ({totalCartCount})
              {totalCartAmount > 0 ? ` · ₹${totalCartAmount}` : ""}
            </span>
          </button>
        </motion.div>

        {/* Category filter pills + search & stock toggle */}
        <div className="mt-10 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center justify-center gap-2 lg:justify-start">
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`relative cursor-pointer rounded-full px-4 py-2 text-xs font-medium tracking-wide transition-colors duration-300 active:scale-95 ${
                    isActive
                      ? "border border-transparent text-[#081c17]"
                      : "glass-pill text-[#9abbb1] hover:border-[#8bf3e6]/45 hover:text-[#f0f7f4]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="collection-active-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute inset-0 -z-0 rounded-full bg-gradient-to-r from-[#6fc4ad] to-[#7bdcd0] shadow-[0_0_10px_rgba(139,243,230,0.16)]"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2.5 lg:justify-end">
            <div className="glass-pill flex items-center gap-2 rounded-full px-3.5 py-2">
              <Search className="h-3.5 w-3.5 text-[#8bf3e6]" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search species..."
                aria-label="Search fish species"
                className="w-36 bg-transparent text-xs text-[#f0f7f4] placeholder-[#9abbb1]/60 outline-none sm:w-44"
              />
            </div>

            <button
              type="button"
              onClick={() => setInStockOnly((v) => !v)}
              aria-pressed={inStockOnly}
              className={`glass-pill inline-flex cursor-pointer items-center gap-2 rounded-full px-3.5 py-2 text-xs font-medium transition-colors ${
                inStockOnly
                  ? "border-[#7fd4bc]/70 text-[#7fd4bc]"
                  : "text-[#9abbb1] hover:text-[#f0f7f4]"
              }`}
            >
              <span
                className={`h-2 w-2 rounded-full ${
                  inStockOnly ? "bg-[#7fd4bc]" : "bg-[#9abbb1]/50"
                }`}
              />
              In Stock Only
            </button>
          </div>
        </div>

        {/* Product Grid */}
        {filteredItems.length === 0 ? (
          <div className="glass-panel mt-10 rounded-3xl p-10 text-center">
            <p className="font-serif text-2xl text-[#f0f7f4]">
              No matching species found
            </p>
            <p className="mt-2 text-sm text-[#9abbb1]">
              Try clearing your search or switching back to All.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory("All");
                setSearchQuery("");
                setInStockOnly(false);
              }}
              className="glass-pill mt-5 cursor-pointer rounded-full px-5 py-2 text-xs font-medium text-[#8bf3e6]"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-5 sm:mt-10 sm:grid-cols-2 sm:gap-7 lg:grid-cols-3">
            {filteredItems.map((item, idx) => {
              const qty = getCardQty(item.id);
              const isAdded = justAddedId === item.id;

              return (
                <motion.article
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.45, delay: idx * 0.05 }}
                  className="glass-panel aquatic-glow-hover group relative flex flex-col overflow-hidden rounded-3xl hover:-translate-y-1.5"
                >
                  <button
                    type="button"
                    onClick={() => setQuickViewItem(item)}
                    className="relative aspect-[4/3] w-full cursor-pointer overflow-hidden bg-[#081c17] text-left"
                  >
                    <img
                      src={item.image}
                      alt={`${item.title} (${item.subtitle}) - Midhula Farm Hut Thrissur`}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#081c17] via-[#081c17]/15 to-transparent opacity-85" />
                    <span className="glass-pill pointer-events-none absolute top-4 left-4 rounded-full px-3.5 py-1 text-[11px] font-medium uppercase tracking-wider text-[#8bf3e6]/95">
                      {item.category}
                    </span>
                    <span className="glass-pill pointer-events-none absolute top-4 right-4 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-medium text-[#f0f7f4]">
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          item.stockStatus === "In Stock"
                            ? "bg-emerald-400"
                            : "bg-amber-400"
                        }`}
                      />
                      {item.stockStatus}
                    </span>
                  </button>

                  <div className="relative flex flex-1 flex-col justify-between p-5 sm:p-6">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="text-xs italic tracking-wide text-[#8bf3e6]/85">
                            {item.subtitle}
                          </p>
                          <button
                            type="button"
                            onClick={() => setQuickViewItem(item)}
                            className="mt-1 cursor-pointer text-left font-serif text-2xl font-medium text-[#f0f7f4] transition-colors duration-300 group-hover:text-white"
                          >
                            {item.title}
                          </button>
                        </div>
                        <div className="text-right">
                          <p className="text-lg font-semibold text-[#7fd4bc]">
                            ₹{item.price}
                          </p>
                          <p className="text-[11px] text-[#9abbb1]">
                            / {item.unitLabel}
                          </p>
                        </div>
                      </div>

                      <p className="mt-2.5 text-sm leading-relaxed text-[#9abbb1]">
                        {item.description}
                      </p>
                    </div>

                    {/* Clean Cart Controls */}
                    <div className="mt-5 flex items-center gap-2.5 border-t border-white/10 pt-4">
                      <div className="glass-pill inline-flex items-center rounded-full px-1.5 py-1">
                        <button
                          type="button"
                          onClick={() => setCardQty(item.id, qty - 1)}
                          aria-label={`Decrease ${item.title} quantity`}
                          className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full text-[#9abbb1] transition-colors hover:bg-white/10 hover:text-white"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="w-7 text-center text-xs font-medium text-[#f0f7f4]">
                          {qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => setCardQty(item.id, qty + 1)}
                          aria-label={`Increase ${item.title} quantity`}
                          className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full text-[#9abbb1] transition-colors hover:bg-white/10 hover:text-white"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleAddToCart(item, qty)}
                        className="flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-full bg-gradient-to-r from-[#6fc4ad] to-[#7bdcd0] px-4 py-2.5 text-xs font-semibold tracking-wide text-[#081c17] shadow-[0_0_10px_rgba(139,243,230,0.12)] transition-transform hover:scale-[1.02] active:scale-95"
                      >
                        {isAdded ? (
                          <>
                            <Check className="h-3.5 w-3.5" />
                            Added
                          </>
                        ) : (
                          <>Add to Cart · ₹{item.price * qty}</>
                        )}
                      </button>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        )}
      </div>

      {/* Floating Cart Button when items are in cart */}
      <AnimatePresence>
        {totalCartCount > 0 && !isCartOpen && (
          <motion.button
            type="button"
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            onClick={() => setIsCartOpen(true)}
            className="fixed right-5 bottom-5 z-40 inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-gradient-to-r from-[#6fc4ad] to-[#7bdcd0] px-5 py-3 text-xs font-semibold text-[#081c17] shadow-[0_6px_18px_rgba(139,243,230,0.18)] transition-transform hover:scale-105 active:scale-95 sm:right-8 sm:bottom-8"
          >
            <ShoppingCart className="h-4 w-4" />
            <span>
              Cart ({totalCartCount}) · ₹{totalCartAmount}
            </span>
          </motion.button>
        )}
      </AnimatePresence>

      <ProductQuickViewModal
        item={quickViewItem}
        onClose={() => setQuickViewItem(null)}
        onAddToCart={handleAddToCart}
      />

      <CartDrawer
        isOpen={isCartOpen}
        items={cart}
        onClose={() => setIsCartOpen(false)}
        onUpdateQuantity={handleUpdateCartQty}
        onRemoveItem={handleRemoveCartItem}
        onClearCart={() => setCart([])}
      />
    </section>
  );
}
