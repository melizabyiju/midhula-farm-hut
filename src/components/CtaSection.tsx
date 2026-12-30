"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export function CtaSection() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#0d261e] py-28 sm:py-36 border-t border-[#1d4438]/70"
    >
      {/* Subtle jade radial tide-glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_45%,rgba(127,212,188,0.14)_0%,rgba(29,68,56,0.32)_38%,rgba(13,38,30,0)_72%)]"
      />

      {/* Soft concentric ripple rings */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
      >
        <div className="h-[26rem] w-[26rem] rounded-full border border-[#7fd4bc]/10 sm:h-[34rem] sm:w-[34rem]" />
        <div className="absolute h-[36rem] w-[36rem] rounded-full border border-[#7fd4bc]/6 sm:h-[46rem] sm:w-[46rem]" />
        <div className="absolute h-[48rem] w-[48rem] rounded-full border border-[#7fd4bc]/4 sm:h-[58rem] sm:w-[58rem]" />
      </div>

      {/* Layered SVG water wave lines */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 320"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-44 w-full opacity-35 sm:h-56"
      >
        <path
          fill="none"
          stroke="#7fd4bc"
          strokeOpacity="0.24"
          strokeWidth="1.2"
          d="M0,192 C240,128 480,256 720,192 C960,128 1200,256 1440,192"
        />
        <path
          fill="none"
          stroke="#7fd4bc"
          strokeOpacity="0.16"
          strokeWidth="1"
          d="M0,232 C300,176 600,280 900,224 C1140,180 1320,248 1440,216"
        />
        <path
          fill="none"
          stroke="#7fd4bc"
          strokeOpacity="0.1"
          strokeWidth="1"
          d="M0,268 C360,224 720,304 1080,252 C1260,226 1380,268 1440,256"
        />
      </svg>

      <div className="relative mx-auto max-w-4xl px-6 text-center lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-2xl"
        >
          <p className="text-xs font-medium uppercase tracking-[0.28em] text-[#7fd4bc]">
            Nooluvally · Thrissur · Kerala
          </p>

          <h2 className="mt-5 font-serif text-4xl font-medium tracking-tight text-[#f0f7f4] sm:text-6xl leading-[1.08]">
            Bring Home a Little{" "}
            <span className="italic text-[#7fd4bc]">Aquatic Beauty</span>
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-[#b7d3ca] sm:text-lg">
            Looking for vibrant guppy strains, peaceful platies, or planted-tank
            shrimp? Explore our collection or follow{" "}
            <span className="font-medium text-[#f0f7f4]">@midhula_farm_hut</span>{" "}
            on Instagram for fresh pond updates.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href="#collection"
              className="inline-flex items-center justify-center rounded-full bg-[#7fd4bc] px-8 py-3.5 text-sm font-semibold tracking-wide text-[#0d261e] shadow-lg shadow-[#041814]/40 transition-all hover:scale-[1.02] hover:bg-[#97e2cd] active:scale-[0.98]"
            >
              Explore Collection
            </a>
            <a
              href="https://www.instagram.com/midhula_farm_hut/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[#7fd4bc]/40 bg-[#133329]/75 px-8 py-3.5 text-sm font-medium tracking-wide text-[#f0f7f4] backdrop-blur-sm transition-colors hover:border-[#7fd4bc] hover:bg-[#1d4438]/80"
            >
              Follow @midhula_farm_hut
              <ArrowUpRight className="h-4 w-4 text-[#7fd4bc]" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
