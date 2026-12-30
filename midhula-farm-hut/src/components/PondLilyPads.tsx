"use client";

import React from "react";
import { motion } from "framer-motion";

export function PondLilyPads() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[3] overflow-hidden"
    >
      {/* Top-left lily pad cluster */}
      <motion.div
        animate={{ y: [0, -8, 0], rotate: [0, 2.5, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -left-8 top-20 opacity-90 drop-shadow-[0_14px_18px_rgba(2,14,10,0.55)] sm:left-10 sm:top-24"
      >
        <svg width="144" height="144" viewBox="0 0 144 144" fill="none">
          <defs>
            <radialGradient id="padGrad1" cx="42%" cy="38%" r="65%">
              <stop offset="0%" stopColor="#3c8c62" />
              <stop offset="55%" stopColor="#245f43" />
              <stop offset="100%" stopColor="#143a29" />
            </radialGradient>
          </defs>
          <path
            d="M72 72 L130 48 A63 63 0 1 1 112 24 Z"
            fill="url(#padGrad1)"
            stroke="#52a67a"
            strokeOpacity="0.45"
            strokeWidth="1.2"
          />
          <path
            d="M72 72 L28 40 M72 72 L18 82 M72 72 L52 124 M72 72 L106 114 M72 72 L76 16"
            stroke="#6cc494"
            strokeWidth="0.9"
            strokeOpacity="0.32"
          />
        </svg>
      </motion.div>

      {/* Secondary small pad near top-left */}
      <motion.div
        animate={{ y: [0, 5, 0], rotate: [0, -2, 0] }}
        transition={{ duration: 8.5, repeat: Infinity, ease: "easeInOut" }}
        className="hidden opacity-80 drop-shadow-[0_10px_14px_rgba(2,14,10,0.5)] sm:block sm:left-40 sm:top-44 absolute"
      >
        <svg width="72" height="72" viewBox="0 0 72 72" fill="none">
          <path
            d="M36 36 L64 26 A30 30 0 1 1 56 14 Z"
            fill="url(#padGrad1)"
            stroke="#52a67a"
            strokeOpacity="0.4"
            strokeWidth="1"
          />
        </svg>
      </motion.div>

      {/* Bottom-right lily pad with blooming lotus */}
      <motion.div
        animate={{ y: [0, 9, 0], rotate: [0, -2.8, 0] }}
        transition={{ duration: 11.5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -right-8 bottom-20 opacity-95 drop-shadow-[0_16px_22px_rgba(2,14,10,0.6)] sm:right-14 sm:bottom-24"
      >
        <svg width="164" height="164" viewBox="0 0 164 164" fill="none">
          <defs>
            <radialGradient id="padGrad2" cx="48%" cy="45%" r="62%">
              <stop offset="0%" stopColor="#38855d" />
              <stop offset="60%" stopColor="#1e533a" />
              <stop offset="100%" stopColor="#103223" />
            </radialGradient>
          </defs>
          <path
            d="M82 82 L20 56 A68 68 0 1 0 42 28 Z"
            fill="url(#padGrad2)"
            stroke="#4d9b72"
            strokeOpacity="0.4"
            strokeWidth="1.2"
          />
          <path
            d="M82 82 L128 48 M82 82 L142 96 M82 82 L104 140 M82 82 L50 130"
            stroke="#6cc494"
            strokeWidth="0.9"
            strokeOpacity="0.28"
          />

          {/* Layered aquatic lotus flower */}
          <g transform="translate(94, 68)">
            <ellipse
              cx="0"
              cy="-12"
              rx="7"
              ry="14"
              fill="#fff1f2"
              opacity="0.94"
            />
            <ellipse
              cx="11"
              cy="-6"
              rx="6.5"
              ry="13"
              transform="rotate(42 11 -6)"
              fill="#ffe4e6"
              opacity="0.92"
            />
            <ellipse
              cx="-11"
              cy="-6"
              rx="6.5"
              ry="13"
              transform="rotate(-42 -11 -6)"
              fill="#ffe4e6"
              opacity="0.92"
            />
            <ellipse
              cx="8"
              cy="7"
              rx="6"
              ry="11.5"
              transform="rotate(115 8 7)"
              fill="#fda4af"
              opacity="0.86"
            />
            <ellipse
              cx="-8"
              cy="7"
              rx="6"
              ry="11.5"
              transform="rotate(-115 -8 7)"
              fill="#fda4af"
              opacity="0.86"
            />
            <circle cx="0" cy="0" r="5" fill="#fde047" />
            <circle cx="0" cy="0" r="2.2" fill="#f59e0b" />
          </g>
        </svg>
      </motion.div>

      {/* Upper-right subtle floating pad */}
      <motion.div
        animate={{ y: [0, -6, 0], rotate: [0, 2, 0] }}
        transition={{ duration: 13, repeat: Infinity, ease: "easeInOut" }}
        className="hidden opacity-75 drop-shadow-[0_12px_16px_rgba(2,14,10,0.45)] md:block md:right-24 md:top-28 absolute"
      >
        <svg width="96" height="96" viewBox="0 0 96 96" fill="none">
          <path
            d="M48 48 L86 32 A40 40 0 1 1 74 16 Z"
            fill="url(#padGrad2)"
            stroke="#4d9b72"
            strokeOpacity="0.35"
            strokeWidth="1"
          />
          <circle cx="52" cy="40" r="4" fill="#fef08a" opacity="0.85" />
        </svg>
      </motion.div>
    </div>
  );
}
