"use client";

import React, { useRef, useCallback, useEffect } from "react";
import { MapPin, Phone } from "lucide-react";
import { PondWaterWebGL, type WaterRipple } from "./PondWaterWebGL";
import { PondLifeCanvas } from "./PondLifeCanvas";

export function Footer() {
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
        pushRipple(e.clientX, e.clientY, 0.35, rect);
      }
    },
    [pushRipple]
  );

  const handlePointerDown = useCallback(
    (e: React.PointerEvent<HTMLElement>) => {
      const rect = e.currentTarget.getBoundingClientRect();
      pushRipple(e.clientX, e.clientY, 0.75, rect);
    },
    [pushRipple]
  );

  return (
    <footer
      id="contact"
      onPointerMove={handlePointerMove}
      onPointerDown={handlePointerDown}
      className="relative overflow-hidden border-t border-white/10 bg-[#04121f] py-12 text-[#b8d4cb] sm:py-14"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden opacity-[0.15]"
      >
        <PondWaterWebGL
          ripplesRef={ripplesRef}
          pointerNormRef={pointerNormRef}
          startTimeRef={startTimeRef}
        />
        <PondLifeCanvas
          ripplesRef={ripplesRef}
          pointerNormRef={pointerNormRef}
          startTimeRef={startTimeRef}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center md:gap-10">
          <div className="flex items-center gap-4">
            <div className="glass-panel relative h-14 w-14 shrink-0 overflow-hidden rounded-2xl shadow-[0_0_12px_rgba(139,243,230,0.06)]">
              <img
                src="/images/logo.png"
                alt="Midhula Farm Hut"
                className="h-full w-full object-contain p-1.5"
              />
            </div>
            <div>
              <h3 className="font-serif text-2xl font-medium text-[#f0f7f4]">
                Midhula Farm Hut
              </h3>
              <p className="text-xs uppercase tracking-[0.2em] text-[#8bf3e6]">
                A Little World of Aquatic Wonders
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-3 text-sm sm:flex-row sm:items-center sm:gap-4">
            <span className="glass-pill inline-flex w-fit items-center gap-2 rounded-full px-4 py-2">
              <MapPin className="h-4 w-4 text-[#8bf3e6]" aria-hidden="true" />
              Nooluvally, Thrissur, Kerala
            </span>
            <a
              href="tel:+918129120437"
              aria-label="Call Midhula Farm Hut at 8129120437"
              className="glass-pill inline-flex w-fit items-center gap-2 rounded-full px-4 py-2 transition-colors duration-300 hover:border-[#8bf3e6]/55 hover:text-[#8bf3e6]"
            >
              <Phone className="h-4 w-4 text-[#8bf3e6]" aria-hidden="true" />
              8129120437
            </a>
          </div>

          <div className="flex items-center gap-3">
            <a
              href="https://www.instagram.com/midhula_farm_hut/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Midhula Farm Hut on Instagram"
              className="glass-pill inline-flex h-11 w-11 items-center justify-center rounded-full text-[#f0f7f4] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#8bf3e6]/45 hover:text-[#8bf3e6] hover:shadow-[0_0_12px_rgba(139,243,230,0.15)] active:scale-95"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden="true">
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
            </a>
            <a
              href="https://www.youtube.com/channel/UCUtYMR_G5RFADsxhUkESfoQ"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Midhula Farm Hut on YouTube"
              className="glass-pill inline-flex h-11 w-11 items-center justify-center rounded-full text-[#f0f7f4] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#8bf3e6]/45 hover:text-[#8bf3e6] hover:shadow-[0_0_12px_rgba(139,243,230,0.15)] active:scale-95"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden="true">
                <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
                <path d="m10 15 5-3-5-3v6Z" />
              </svg>
            </a>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 text-left text-xs text-[#b8d4cb] sm:flex sm:items-center sm:justify-between">
          <p>
            © 2026 Midhula Farm Hut. All rights reserved.
          </p>
          <p className="mt-2 sm:mt-0">
            Ornamental Fish Farm · Nooluvally, Thrissur, Kerala
          </p>
        </div>
      </div>
    </footer>
  );
}
