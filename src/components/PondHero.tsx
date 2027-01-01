"use client";

import React, { useRef, useCallback, useEffect } from "react";
import { ChevronDown } from "lucide-react";
import { PondWaterWebGL, type WaterRipple } from "./PondWaterWebGL";
import { PondDepthLayer } from "./PondDepthLayer";
import { PondLifeCanvas } from "./PondLifeCanvas";
import { PondLilyPads } from "./PondLilyPads";

export function PondHero() {
  const ripplesRef = useRef<WaterRipple[]>([]);
  const pointerNormRef = useRef<{ x: number; y: number }>({ x: 0.5, y: 0.5 });
  const startTimeRef = useRef<number>(0);
  const lastMoveRippleRef = useRef<number>(0);

  useEffect(() => {
    startTimeRef.current = performance.now();
  }, []);

  const pushRipple = useCallback((clientX: number, clientY: number, strength: number, rect?: DOMRect) => {
    const nowSec = (performance.now() - startTimeRef.current) * 0.001;
    const x = rect ? (clientX - rect.left) / Math.max(rect.width, 1) : clientX / (window.innerWidth || 1);
    const y = rect ? (clientY - rect.top) / Math.max(rect.height, 1) : clientY / (window.innerHeight || 1);
    if (x < 0 || y < 0 || x > 1 || y > 1) return;
    ripplesRef.current.unshift({
      x,
      y,
      time: nowSec,
      strength,
    });
    if (ripplesRef.current.length > 12) {
      ripplesRef.current.pop();
    }
  }, []);

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLElement>) => {
      const rect = e.currentTarget.getBoundingClientRect();
      pointerNormRef.current = {
        x: (e.clientX - rect.left) / Math.max(rect.width, 1),
        y: (e.clientY - rect.top) / Math.max(rect.height, 1),
      };
      const now = performance.now();
      if (now - lastMoveRippleRef.current > 90) {
        lastMoveRippleRef.current = now;
        pushRipple(e.clientX, e.clientY, 0.42, rect);
      }
    },
    [pushRipple]
  );

  const handlePointerDown = useCallback(
    (e: React.PointerEvent<HTMLElement>) => {
      const rect = e.currentTarget.getBoundingClientRect();
      pushRipple(e.clientX, e.clientY, 0.9, rect);
    },
    [pushRipple]
  );

  const handleScrollDown = useCallback(() => {
    const collectionEl = document.getElementById("collection");
    if (collectionEl) {
      collectionEl.scrollIntoView({ behavior: "smooth" });
    } else {
      window.scrollBy({ top: window.innerHeight, behavior: "smooth" });
    }
  }, []);

  return (
    <section
      onPointerMove={handlePointerMove}
      onPointerDown={handlePointerDown}
      className="relative flex h-[100dvh] min-h-[600px] w-full select-none items-center justify-center overflow-hidden bg-[#041813]"
    >
      <PondWaterWebGL
        ripplesRef={ripplesRef}
        pointerNormRef={pointerNormRef}
        startTimeRef={startTimeRef}
      />

      <PondDepthLayer
        pointerNormRef={pointerNormRef}
        startTimeRef={startTimeRef}
      />

      <PondLifeCanvas
        ripplesRef={ripplesRef}
        pointerNormRef={pointerNormRef}
        startTimeRef={startTimeRef}
      />

      <PondLilyPads />

      <header className="pointer-events-auto absolute top-0 left-0 right-0 z-20 flex items-center justify-between gap-2 px-5 py-4 sm:px-10 sm:py-6">
        <a href="#" className="group flex items-center gap-2.5 sm:gap-3">
          <img
            src="/images/logo.png"
            alt="Midhula Farm Hut"
            className="h-9 w-9 shrink-0 rounded-full border border-emerald-200/35 object-contain shadow-md transition-all duration-300 group-hover:scale-105 group-hover:border-[#8bf3e6]/45 group-hover:shadow-[0_0_12px_rgba(139,243,230,0.16)] sm:h-10 sm:w-10"
          />
          <span className="whitespace-nowrap text-[11px] font-medium tracking-[0.1em] uppercase text-[#f5f3ea]/90 transition-colors duration-300 group-hover:text-white sm:text-sm sm:tracking-[0.14em]">
            midhula farm hut
          </span>
        </a>

        <nav
          aria-label="Primary"
          className="glass-pill hidden items-center gap-7 rounded-full px-6 py-2 text-sm tracking-wide text-[#f5f3ea]/80 shadow-[0_8px_28px_rgba(0,0,0,0.28)] sm:flex"
        >
          <a href="#" className="relative py-0.5 transition-colors duration-300 hover:text-[#8bf3e6]">
            home
          </a>
          <a href="#collection" className="relative py-0.5 transition-colors duration-300 hover:text-[#8bf3e6]">
            collection
          </a>
          <a href="#contact" className="relative py-0.5 transition-colors duration-300 hover:text-[#8bf3e6]">
            contact
          </a>
        </nav>

        <nav
          aria-label="Mobile"
          className="glass-pill flex items-center gap-3.5 rounded-full px-3.5 py-1.5 text-xs tracking-wide text-[#f5f3ea]/85 sm:hidden"
        >
          <a href="#collection" className="transition-colors duration-300 hover:text-[#8bf3e6]">
            collection
          </a>
          <a href="#contact" className="transition-colors duration-300 hover:text-[#8bf3e6]">
            contact
          </a>
        </nav>

        <div className="hidden sm:block sm:w-28" aria-hidden="true" />
      </header>

      <div className="pointer-events-none relative z-10 mx-auto max-w-4xl px-6 text-center">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 -z-10 h-44 w-[340px] -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(ellipse_at_center,rgba(3,22,17,0.48)_0%,rgba(3,22,17,0)_72%)] sm:h-56 sm:w-[680px]"
        />
        <h1 className="font-serif text-4xl font-medium leading-[1.12] tracking-[-0.015em] text-[#f4faf7] [text-shadow:0_3px_22px_rgba(2,16,12,0.78),0_1px_4px_rgba(0,0,0,0.45)] sm:text-6xl md:text-7xl">
          A Little World of{" "}
          <span className="italic text-[#e6f4ea]">Aquatic Wonders.</span>
        </h1>
      </div>

      <div className="pointer-events-none absolute bottom-6 left-5 z-10 pr-16 sm:bottom-10 sm:left-10 sm:pr-0">
        <p className="font-serif text-lg font-medium italic tracking-wide text-[#f4faf7]/95 [text-shadow:0_2px_12px_rgba(2,16,12,0.78)] sm:text-xl">
          Nooluvally, Thrissur · Kerala
        </p>
        <p className="mt-0.5 text-xs tracking-wide text-emerald-50/90 [text-shadow:0_1px_8px_rgba(2,16,12,0.78)]">
          Ornamental guppies, platies &amp; aquatic life.
        </p>
      </div>

      <div className="pointer-events-auto absolute right-5 bottom-6 z-10 flex items-center gap-4 sm:right-10 sm:bottom-8">
        <span className="glass-pill hidden rounded-full px-3.5 py-1.5 text-[11px] tracking-wide text-emerald-100/75 md:inline">
          Touch the water to ripple · Double-tap to leap
        </span>
        <button
          type="button"
          onClick={handleScrollDown}
          aria-label="Scroll to Live Store"
          className="glass-pill flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-[#f5f3ea]/85 shadow-[0_0_10px_rgba(139,243,230,0.08)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#8bf3e6]/45 hover:text-white hover:shadow-[0_0_14px_rgba(139,243,230,0.18)] active:scale-95"
        >
          <ChevronDown className="h-4 w-4" />
        </button>
      </div>
    </section>
  );
}

export default PondHero;
