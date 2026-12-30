"use client";

import React, { useRef, useCallback, useEffect } from "react";
import { ChevronDown } from "lucide-react";
import { PondWaterWebGL, type WaterRipple } from "./PondWaterWebGL";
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

  const pushRipple = useCallback((clientX: number, clientY: number, strength: number) => {
    const nowSec = (performance.now() - startTimeRef.current) * 0.001;
    const w = window.innerWidth || 1;
    const h = window.innerHeight || 1;
    ripplesRef.current.unshift({
      x: clientX / w,
      y: clientY / h,
      time: nowSec,
      strength,
    });
    if (ripplesRef.current.length > 12) {
      ripplesRef.current.pop();
    }
  }, []);

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLElement>) => {
      const w = window.innerWidth || 1;
      const h = window.innerHeight || 1;
      pointerNormRef.current = {
        x: e.clientX / w,
        y: e.clientY / h,
      };
      const now = performance.now();
      if (now - lastMoveRippleRef.current > 180) {
        lastMoveRippleRef.current = now;
        pushRipple(e.clientX, e.clientY, 0.35);
      }
    },
    [pushRipple]
  );

  const handlePointerDown = useCallback(
    (e: React.PointerEvent<HTMLElement>) => {
      pushRipple(e.clientX, e.clientY, 0.9);
    },
    [pushRipple]
  );

  const handleScrollDown = useCallback(() => {
    const introEl = document.getElementById("introduction");
    if (introEl) {
      introEl.scrollIntoView({ behavior: "smooth" });
    } else {
      window.scrollBy({ top: window.innerHeight, behavior: "smooth" });
    }
  }, []);

  return (
    <section
      onPointerMove={handlePointerMove}
      onPointerDown={handlePointerDown}
      className="relative flex h-screen min-h-[640px] w-full select-none items-center justify-center overflow-hidden bg-[#041813]"
    >
      {/* Layer 1: WebGL deep emerald pond, caustics, light rays & interactive ripples */}
      <PondWaterWebGL ripplesRef={ripplesRef} pointerNormRef={pointerNormRef} />

      {/* Layer 2: Depth-layered realistic ornamental fish & floating particles */}
      <PondLifeCanvas
        ripplesRef={ripplesRef}
        pointerNormRef={pointerNormRef}
        startTimeRef={startTimeRef}
      />

      {/* Layer 3: Organic lily pads & blooming aquatic lotus */}
      <PondLilyPads />

      {/* Minimal Murk-inspired Top Bar */}
      <header className="pointer-events-auto absolute top-0 left-0 right-0 z-20 flex items-center justify-between px-6 py-5 sm:px-10 sm:py-6">
        <a href="#" className="group flex items-center gap-3">
          <img
            src="/images/logo.png"
            alt="Midhula Farm Hut"
            className="h-9 w-9 rounded-full border border-emerald-200/35 object-cover shadow-md transition-transform duration-300 group-hover:scale-105"
          />
          <span className="text-sm font-medium tracking-[0.14em] uppercase text-[#f5f3ea]/90">
            midhula farm hut
          </span>
        </a>

        <nav
          aria-label="Primary"
          className="hidden items-center gap-8 text-sm tracking-wide text-[#f5f3ea]/75 sm:flex"
        >
          <a href="#introduction" className="transition-colors hover:text-[#f5f3ea]">
            home
          </a>
          <a href="#collection" className="transition-colors hover:text-[#f5f3ea]">
            collection
          </a>
          <a href="#farm-showcase" className="transition-colors hover:text-[#f5f3ea]">
            farm
          </a>
          <a href="#contact" className="transition-colors hover:text-[#f5f3ea]">
            contact
          </a>
        </nav>

        <div className="w-9 sm:w-28" aria-hidden="true" />
      </header>

      {/* Giant Centered Cream/Ivory Editorial Serif Headline (Preserved) */}
      <div className="pointer-events-none relative z-10 mx-auto max-w-4xl px-6 text-center">
        <h1 className="font-serif text-4xl font-normal leading-[1.08] tracking-tight text-[#f7f4eb] drop-shadow-[0_6px_28px_rgba(4,20,15,0.7)] sm:text-6xl md:text-7xl">
          A Little World of{" "}
          <span className="italic text-[#e6f4ea]">Aquatic Wonders.</span>
        </h1>
      </div>

      {/* Bottom-left location accent */}
      <div className="pointer-events-none absolute bottom-6 left-6 z-10 sm:bottom-8 sm:left-10">
        <p className="font-serif text-lg italic text-[#f5f3ea]/95 sm:text-xl">
          Nooluvally, Thrissur
        </p>
        <p className="text-xs tracking-wide text-emerald-100/75">
          Ornamental fish farm in Kerala.
        </p>
      </div>

      {/* Bottom-right subtle hint + scroll-down cue */}
      <div className="pointer-events-auto absolute right-6 bottom-6 z-10 flex items-center gap-4 sm:right-10 sm:bottom-8">
        <span className="hidden text-[11px] tracking-wide text-emerald-100/65 md:inline">
          Move or click to ripple · Double-click to make fish leap
        </span>
        <button
          type="button"
          onClick={handleScrollDown}
          aria-label="Scroll to Introduction"
          className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-emerald-200/30 bg-[#103025]/65 text-[#f5f3ea]/85 backdrop-blur-md transition-colors hover:border-emerald-200/60 hover:text-white"
        >
          <ChevronDown className="h-4 w-4" />
        </button>
      </div>
    </section>
  );
}

export default PondHero;
