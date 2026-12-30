"use client";

import React from "react";
import { motion } from "framer-motion";

export function PondLilyPads() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-10 overflow-hidden"
    >
      {/* Top-left floating lily pad */}
      <motion.div
        animate={{ y: [0, -8, 0], rotate: [0, 2.5, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -left-8 top-16 w-36 opacity-90 drop-shadow-[0_18px_22px_rgba(2,14,10,0.65)] sm:left-8 sm:top-20 sm:w-48"
      >
        <img
          src="/images/lily-pad.png"
          alt=""
          className="h-auto w-full select-none object-contain"
        />
      </motion.div>

      {/* Bottom-right floating lotus pad */}
      <motion.div
        animate={{ y: [0, 9, 0], rotate: [0, -2.5, 0] }}
        transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -right-8 bottom-16 w-44 opacity-95 drop-shadow-[0_20px_26px_rgba(2,14,10,0.7)] sm:right-12 sm:bottom-20 sm:w-56"
      >
        <img
          src="/images/lotus-pad.png"
          alt=""
          className="h-auto w-full select-none object-contain"
        />
      </motion.div>

      {/* Top-right small lily pad accent */}
      <motion.div
        animate={{ y: [0, 6, 0], x: [0, -4, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="hidden sm:block absolute right-20 top-24 w-28 opacity-80 drop-shadow-[0_14px_18px_rgba(2,14,10,0.6)]"
      >
        <img
          src="/images/lily-pad.png"
          alt=""
          className="h-auto w-full -rotate-45 select-none object-contain"
        />
      </motion.div>
    </div>
  );
}

export default PondLilyPads;
