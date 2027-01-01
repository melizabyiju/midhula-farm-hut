"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  CheckCircle2,
  Minus,
  Plus,
  ShoppingCart,
  Trash2,
  X,
} from "lucide-react";
import type { StoreItem } from "@/data/storeItems";

export interface CartItem {
  itemId: string;
  title: string;
  image: string;
  unitLabel: string;
  price: number;
  quantity: number;
}

interface ProductQuickViewModalProps {
  item: StoreItem | null;
  onClose: () => void;
  onAddToCart: (item: StoreItem, quantity: number, openCart?: boolean) => void;
}

export function ProductQuickViewModal({
  item,
  onClose,
  onAddToCart,
}: ProductQuickViewModalProps) {
  useEffect(() => {
    if (!item) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [item, onClose]);

  return (
    <AnimatePresence>
      {item && (
        <ProductQuickViewContent
          key={item.id}
          item={item}
          onClose={onClose}
          onAddToCart={onAddToCart}
        />
      )}
    </AnimatePresence>
  );
}

function ProductQuickViewContent({
  item,
  onClose,
  onAddToCart,
}: {
  item: StoreItem;
  onClose: () => void;
  onAddToCart: (item: StoreItem, quantity: number, openCart?: boolean) => void;
}) {
  const [quantity, setQuantity] = useState<number>(1);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#04100d]/80 p-4 backdrop-blur-md"
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby="quick-view-title"
        initial={{ opacity: 0, scale: 0.95, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 12 }}
        transition={{ type: "spring", stiffness: 320, damping: 28 }}
        onClick={(e) => e.stopPropagation()}
        className="glass-panel relative grid max-h-[90dvh] w-full max-w-2xl grid-cols-1 overflow-y-auto rounded-3xl border border-[#7fd4bc]/25 md:grid-cols-12 md:overflow-hidden"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product details"
          className="glass-pill absolute top-4 right-4 z-20 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-[#f0f7f4] transition-colors hover:border-[#8bf3e6]/60 hover:text-[#8bf3e6]"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="relative aspect-[4/3] bg-[#081c17] md:col-span-5 md:aspect-auto">
          <img
            src={item.image}
            alt={item.title}
            className="h-full w-full object-cover"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#081c17]/80 via-transparent to-transparent" />
          <span className="glass-pill absolute bottom-4 left-4 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-medium text-[#7fd4bc]">
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                item.stockStatus === "In Stock"
                  ? "bg-emerald-400"
                  : "bg-amber-400"
              }`}
            />
            {item.stockStatus}
          </span>
        </div>

        <div className="flex flex-col justify-between p-6 sm:p-7 md:col-span-7">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#8bf3e6]">
              {item.subtitle} · {item.category}
            </p>
            <h3
              id="quick-view-title"
              className="mt-1.5 font-serif text-3xl font-medium text-[#f0f7f4]"
            >
              {item.title}
            </h3>

            <div className="mt-3 flex items-baseline gap-2">
              <span className="text-2xl font-semibold text-[#7fd4bc]">
                ₹{item.price}
              </span>
              <span className="text-xs text-[#9abbb1]">/ {item.unitLabel}</span>
            </div>

            <p className="mt-3 text-sm leading-relaxed text-[#9abbb1]">
              {item.description}
            </p>

            <div className="mt-5 grid grid-cols-3 gap-2 rounded-2xl border border-white/10 bg-[#081c17]/70 p-3 text-center">
              <div>
                <p className="text-[10px] uppercase tracking-wider text-[#9abbb1]">
                  Temp
                </p>
                <p className="mt-0.5 text-xs font-medium text-[#f0f7f4]">
                  {item.specs.temp}
                </p>
              </div>
              <div className="border-x border-white/10">
                <p className="text-[10px] uppercase tracking-wider text-[#9abbb1]">
                  Nature
                </p>
                <p className="mt-0.5 text-xs font-medium text-[#f0f7f4]">
                  {item.specs.temperament}
                </p>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-wider text-[#9abbb1]">
                  Care
                </p>
                <p className="mt-0.5 text-xs font-medium text-[#f0f7f4]">
                  {item.specs.care}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-5 flex flex-col gap-2.5 sm:mt-6 sm:flex-row sm:items-center sm:gap-3">
            <div className="flex items-center gap-2.5 sm:flex-1">
              <div className="glass-pill inline-flex shrink-0 items-center rounded-full px-2 py-1">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full text-[#9abbb1] transition-colors hover:bg-white/10 hover:text-white"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span className="w-8 text-center text-sm font-medium text-[#f0f7f4]">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                  aria-label="Increase quantity"
                  className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full text-[#9abbb1] transition-colors hover:bg-white/10 hover:text-white"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => {
                  onAddToCart(item, quantity, false);
                  onClose();
                }}
                className="flex-1 cursor-pointer rounded-full bg-gradient-to-r from-[#6fc4ad] to-[#7bdcd0] px-4 py-2.5 text-xs font-semibold tracking-wide whitespace-nowrap text-[#081c17] shadow-[0_0_12px_rgba(139,243,230,0.14)] transition-transform hover:scale-[1.02] active:scale-95 sm:px-5"
              >
                Add to Cart · ₹{item.price * quantity}
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                onAddToCart(item, quantity, true);
                onClose();
              }}
              className="glass-pill w-full cursor-pointer rounded-full px-5 py-2.5 text-xs font-medium text-[#f0f7f4] transition-colors hover:border-[#8bf3e6]/55 hover:text-[#8bf3e6] sm:w-auto"
            >
              Buy Now
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (itemId: string, delta: number) => void;
  onRemoveItem: (itemId: string) => void;
  onClearCart: () => void;
}

type PaymentMethod = "UPI / GPay" | "Card" | "Cash on Farm";

export function CartDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [pinCode, setPinCode] = useState("680684");
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("UPI / GPay");
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [confirmedOrderId, setConfirmedOrderId] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const totalCount = items.reduce((sum, i) => sum + i.quantity, 0);
  const isLocalThrissur = pinCode.trim().startsWith("680");
  const deliveryFee =
    items.length === 0
      ? 0
      : paymentMethod === "Cash on Farm"
        ? 0
        : subtotal >= 1500
          ? 0
          : isLocalThrissur
            ? 80
            : 140;
  const grandTotal = subtotal + deliveryFee;

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;
    const randomCode = Math.floor(1000 + Math.random() * 9000);
    setConfirmedOrderId(`MFH-${randomCode}`);
  };

  const handleResetAfterOrder = () => {
    setConfirmedOrderId(null);
    onClearCart();
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex justify-end bg-[#04100d]/75 backdrop-blur-sm"
        >
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Your Cart"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 32 }}
            onClick={(e) => e.stopPropagation()}
            className="glass-panel flex h-full w-full max-w-md flex-col border-l border-[#7fd4bc]/25 bg-[#081c17]/95"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/10 px-6 py-5">
              <div className="flex items-center gap-2.5">
                <ShoppingCart className="h-5 w-5 text-[#7fd4bc]" />
                <h3 className="font-serif text-xl font-medium text-[#f0f7f4]">
                  Cart{" "}
                  <span className="text-sm font-sans text-[#8bf3e6]">
                    ({totalCount})
                  </span>
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close cart"
                className="glass-pill flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-[#9abbb1] transition-colors hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {confirmedOrderId ? (
              <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#7fd4bc]/15 text-[#7fd4bc] ring-1 ring-[#7fd4bc]/40">
                  <CheckCircle2 className="h-9 w-9" />
                </div>
                <p className="mt-5 text-xs font-medium uppercase tracking-[0.22em] text-[#8bf3e6]">
                  Order Placed
                </p>
                <h4 className="mt-2 font-serif text-3xl font-medium text-[#f0f7f4]">
                  #{confirmedOrderId}
                </h4>
                <p className="mt-3 text-sm leading-relaxed text-[#9abbb1]">
                  {customerName ? `${customerName}, your` : "Your"} order of{" "}
                  {totalCount} {totalCount === 1 ? "item" : "items"} (₹
                  {grandTotal} via {paymentMethod}) has been recorded.
                </p>
                <button
                  type="button"
                  onClick={handleResetAfterOrder}
                  className="mt-8 w-full cursor-pointer rounded-full bg-gradient-to-r from-[#6fc4ad] to-[#7bdcd0] py-3 text-sm font-semibold text-[#081c17] shadow-[0_0_12px_rgba(139,243,230,0.14)] transition-transform hover:scale-[1.01] active:scale-95"
                >
                  Continue Shopping
                </button>
              </div>
            ) : items.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
                <div className="glass-pill flex h-14 w-14 items-center justify-center rounded-full text-[#8bf3e6]">
                  <ShoppingCart className="h-6 w-6" />
                </div>
                <h4 className="mt-4 font-serif text-2xl font-medium text-[#f0f7f4]">
                  Your cart is empty
                </h4>
                <p className="mt-2 max-w-xs text-sm text-[#9abbb1]">
                  Add fish or shrimp from the collection to place an order.
                </p>
                <button
                  type="button"
                  onClick={onClose}
                  className="glass-pill mt-6 cursor-pointer rounded-full px-6 py-2.5 text-xs font-medium text-[#8bf3e6] transition-colors hover:border-[#8bf3e6]/60"
                >
                  Browse Collection
                </button>
              </div>
            ) : (
              <form
                onSubmit={handlePlaceOrder}
                className="flex flex-1 flex-col overflow-hidden"
              >
                <div className="flex-1 space-y-4 overflow-y-auto px-6 py-5">
                  <div className="space-y-3">
                    {items.map((item) => (
                      <div
                        key={item.itemId}
                        className="flex items-center gap-3.5 rounded-2xl border border-white/10 bg-[#051410]/70 p-3"
                      >
                        <img
                          src={item.image}
                          alt={item.title}
                          className="h-14 w-14 shrink-0 rounded-xl object-cover"
                        />
                        <div className="min-w-0 flex-1">
                          <p className="truncate font-serif text-base font-medium text-[#f0f7f4]">
                            {item.title}
                          </p>
                          <p className="text-[11px] text-[#8bf3e6]">
                            ₹{item.price} / {item.unitLabel}
                          </p>
                          <div className="mt-2 flex items-center gap-2">
                            <div className="glass-pill inline-flex items-center rounded-full px-1.5 py-0.5">
                              <button
                                type="button"
                                onClick={() =>
                                  onUpdateQuantity(item.itemId, -1)
                                }
                                aria-label={`Decrease ${item.title} quantity`}
                                className="flex h-5 w-5 cursor-pointer items-center justify-center rounded-full text-[#9abbb1] hover:text-white"
                              >
                                <Minus className="h-3 w-3" />
                              </button>
                              <span className="w-6 text-center text-xs font-medium text-[#f0f7f4]">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => onUpdateQuantity(item.itemId, 1)}
                                aria-label={`Increase ${item.title} quantity`}
                                className="flex h-5 w-5 cursor-pointer items-center justify-center rounded-full text-[#9abbb1] hover:text-white"
                              >
                                <Plus className="h-3 w-3" />
                              </button>
                            </div>
                          </div>
                        </div>
                        <div className="flex flex-col items-end justify-between self-stretch">
                          <button
                            type="button"
                            onClick={() => onRemoveItem(item.itemId)}
                            aria-label={`Remove ${item.title}`}
                            className="cursor-pointer text-[#9abbb1]/70 transition-colors hover:text-rose-400"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                          <span className="text-sm font-semibold text-[#7fd4bc]">
                            ₹{item.price * item.quantity}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Delivery & Contact */}
                  <div className="space-y-3 rounded-2xl border border-white/10 bg-[#051410]/60 p-4">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium text-[#f0f7f4]">
                        Delivery PIN Code
                      </span>
                      <span className="text-[11px] text-[#7fd4bc]">
                        {paymentMethod === "Cash on Farm"
                          ? "Farm Pickup (Free)"
                          : subtotal >= 1500
                            ? "Free Delivery"
                            : isLocalThrissur
                              ? "Thrissur · ₹80"
                              : "Courier · ₹140"}
                      </span>
                    </div>
                    <input
                      type="text"
                      maxLength={6}
                      value={pinCode}
                      onChange={(e) => setPinCode(e.target.value)}
                      placeholder="6-digit PIN (e.g. 680684)"
                      className="w-full rounded-xl border border-white/15 bg-[#081c17] px-3 py-2 text-xs text-[#f0f7f4] placeholder-[#9abbb1]/50 outline-none focus:border-[#8bf3e6]/60"
                    />
                    <div className="grid grid-cols-2 gap-2">
                      <input
                        type="text"
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        placeholder="Name (optional)"
                        className="w-full rounded-xl border border-white/15 bg-[#081c17] px-3 py-2 text-xs text-[#f0f7f4] placeholder-[#9abbb1]/50 outline-none focus:border-[#8bf3e6]/60"
                      />
                      <input
                        type="tel"
                        value={customerPhone}
                        onChange={(e) => setCustomerPhone(e.target.value)}
                        placeholder="Phone (optional)"
                        className="w-full rounded-xl border border-white/15 bg-[#081c17] px-3 py-2 text-xs text-[#f0f7f4] placeholder-[#9abbb1]/50 outline-none focus:border-[#8bf3e6]/60"
                      />
                    </div>
                  </div>

                  {/* Payment Pills */}
                  <div>
                    <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#9abbb1]">
                      Payment
                    </p>
                    <div className="mt-2 grid grid-cols-3 gap-2">
                      {(["UPI / GPay", "Card", "Cash on Farm"] as PaymentMethod[]).map(
                        (method) => {
                          const active = paymentMethod === method;
                          return (
                            <button
                              key={method}
                              type="button"
                              onClick={() => setPaymentMethod(method)}
                              className={`cursor-pointer rounded-xl px-2 py-2 text-[11px] font-medium transition-all ${
                                active
                                  ? "bg-gradient-to-r from-[#6fc4ad] to-[#7bdcd0] text-[#081c17] shadow-[0_0_8px_rgba(139,243,230,0.12)]"
                                  : "glass-pill text-[#9abbb1] hover:text-[#f0f7f4]"
                              }`}
                            >
                              {method}
                            </button>
                          );
                        }
                      )}
                    </div>
                  </div>
                </div>

                {/* Footer Summary */}
                <div className="border-t border-white/10 bg-[#051410]/90 px-6 py-5">
                  <div className="space-y-1.5 text-xs text-[#9abbb1]">
                    <div className="flex justify-between">
                      <span>Subtotal</span>
                      <span className="text-[#f0f7f4]">₹{subtotal}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Delivery</span>
                      <span className="text-[#f0f7f4]">
                        {deliveryFee === 0 ? "Free" : `₹${deliveryFee}`}
                      </span>
                    </div>
                    <div className="flex justify-between border-t border-white/10 pt-2 text-sm font-semibold text-[#f0f7f4]">
                      <span>Total</span>
                      <span className="text-[#7fd4bc]">₹{grandTotal}</span>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="mt-4 flex w-full cursor-pointer items-center justify-center rounded-full bg-gradient-to-r from-[#6fc4ad] to-[#7bdcd0] py-3 text-sm font-semibold text-[#081c17] shadow-[0_0_12px_rgba(139,243,230,0.15)] transition-transform hover:scale-[1.01] active:scale-95"
                  >
                    Place Order · ₹{grandTotal}
                  </button>
                </div>
              </form>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
