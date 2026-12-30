"use client";

import React, { useEffect, useRef } from "react";
import type { WaterRipple } from "./PondWaterWebGL";

type Species = "hero-guppy" | "guppy" | "platy";

interface OrnamentalFish {
  x: number;
  y: number;
  angle: number;
  targetAngle: number;
  speed: number;
  baseSpeed: number;
  size: number;
  depth: number; // 0.55 (deep) to 1.0 (surface)
  species: Species;
  phase: number;
  phaseSpeed: number;
  leapProgress: number;
  wanderTimer: number;
  bodyColor: string;
  midColor: string;
  bellyColor: string;
  tailColorA: string;
  tailColorB: string;
  spotColor: string;
}

interface FloatingParticle {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  alpha: number;
  wobble: number;
  kind: "bubble" | "duckweed";
  shade: string;
}

interface PondLifeCanvasProps {
  ripplesRef: React.MutableRefObject<WaterRipple[]>;
  pointerNormRef: React.MutableRefObject<{ x: number; y: number }>;
  startTimeRef: React.MutableRefObject<number>;
}

// Inspired by the uploaded Rainbow/Mosaic Cobra Guppy & vibrant platies
const GUPPY_PALETTES = [
  {
    // Rainbow Mosaic Cobra Guppy (matches uploaded reference)
    bodyColor: "#0ea5e9",
    midColor: "#2dd4bf",
    bellyColor: "#e0f2fe",
    tailColorA: "#f97316",
    tailColorB: "#fde047",
    spotColor: "#1e1b18",
  },
  {
    // Blue Grass / Iridescent Guppy
    bodyColor: "#38bdf8",
    midColor: "#818cf8",
    bellyColor: "#e0e7ff",
    tailColorA: "#6366f1",
    tailColorB: "#c084fc",
    spotColor: "#0f172a",
  },
  {
    // Red-Tail Cobra Guppy
    bodyColor: "#14b8a6",
    midColor: "#38bdf8",
    bellyColor: "#ccfbf1",
    tailColorA: "#ef4444",
    tailColorB: "#fb923c",
    spotColor: "#271313",
  },
  {
    // Golden Sunset Guppy
    bodyColor: "#f59e0b",
    midColor: "#fbbf24",
    bellyColor: "#fef3c7",
    tailColorA: "#ea580c",
    tailColorB: "#fde047",
    spotColor: "#451a03",
  },
];

const PLATY_PALETTES = [
  {
    bodyColor: "#ea580c",
    midColor: "#f97316",
    bellyColor: "#fed7aa",
    tailColorA: "#dc2626",
    tailColorB: "#1c1917",
    spotColor: "#292524",
  },
  {
    bodyColor: "#dc2626",
    midColor: "#ef4444",
    bellyColor: "#fecaca",
    tailColorA: "#b91c1c",
    tailColorB: "#fb923c",
    spotColor: "#450a0a",
  },
  {
    bodyColor: "#0284c7",
    midColor: "#38bdf8",
    bellyColor: "#bae6fd",
    tailColorA: "#0369a1",
    tailColorB: "#0f172a",
    spotColor: "#0c4a6e",
  },
];

function rand(min: number, max: number): number {
  return min + Math.random() * (max - min);
}

function normalizeAngle(angle: number): number {
  while (angle > Math.PI) angle -= Math.PI * 2;
  while (angle < -Math.PI) angle += Math.PI * 2;
  return angle;
}

export function PondLifeCanvas({
  ripplesRef,
  pointerNormRef,
  startTimeRef,
}: PondLifeCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    const pushRipple = (px: number, py: number, strength = 0.7) => {
      const nowSec = (performance.now() - startTimeRef.current) * 0.001;
      const list = ripplesRef.current;
      list.unshift({
        x: px / Math.max(width, 1),
        y: py / Math.max(height, 1),
        time: nowSec,
        strength,
      });
      if (list.length > 12) list.pop();
    };

    // One large, realistic hero ornamental guppy (Murk-style focal swimmer)
    const heroFish: OrnamentalFish = {
      x: width * 0.55,
      y: height * 0.58,
      angle: -0.4,
      targetAngle: -0.4,
      speed: 0.72,
      baseSpeed: 0.72,
      size: width < 640 ? 40 : 54,
      depth: 1.0,
      species: "hero-guppy",
      phase: 0,
      phaseSpeed: 0.1,
      leapProgress: 0,
      wanderTimer: 3.2,
      ...GUPPY_PALETTES[0],
    };

    const smallCount = width < 640 ? 8 : 13;
    const smallFishes: OrnamentalFish[] = Array.from(
      { length: smallCount },
      (_, i) => {
        const isDeep = i < Math.floor(smallCount * 0.4);
        const species: Species = i % 3 === 0 ? "platy" : "guppy";
        const palette =
          species === "guppy"
            ? GUPPY_PALETTES[i % GUPPY_PALETTES.length]
            : PLATY_PALETTES[i % PLATY_PALETTES.length];
        const depth = isDeep ? rand(0.55, 0.72) : rand(0.84, 0.96);
        const baseSpeed = isDeep ? rand(0.42, 0.65) : rand(0.68, 1.05);

        return {
          x: rand(width * 0.1, width * 0.9),
          y: rand(height * 0.12, height * 0.88),
          angle: rand(-Math.PI, Math.PI),
          targetAngle: rand(-Math.PI, Math.PI),
          speed: baseSpeed,
          baseSpeed,
          size: (species === "guppy" ? rand(18, 25) : rand(20, 27)) * depth,
          depth,
          species,
          phase: rand(0, Math.PI * 2),
          phaseSpeed: rand(0.11, 0.16),
          leapProgress: 0,
          wanderTimer: rand(1.5, 4.5),
          ...palette,
        };
      }
    );

    const fishes: OrnamentalFish[] = [...smallFishes, heroFish].sort(
      (a, b) => a.depth - b.depth
    );

    const particles: FloatingParticle[] = [
      ...Array.from({ length: 22 }, () => ({
        x: rand(0, width),
        y: rand(0, height),
        r: rand(1.2, 2.6),
        vx: rand(-0.08, 0.08),
        vy: rand(-0.2, -0.06),
        alpha: rand(0.14, 0.36),
        wobble: rand(0, Math.PI * 2),
        kind: "bubble" as const,
        shade: "#d1fae5",
      })),
      ...Array.from({ length: 16 }, () => ({
        x: rand(0, width),
        y: rand(0, height),
        r: rand(2.2, 4.4),
        vx: rand(-0.06, 0.08),
        vy: rand(-0.05, 0.05),
        alpha: rand(0.35, 0.62),
        wobble: rand(0, Math.PI * 2),
        kind: "duckweed" as const,
        shade: Math.random() > 0.5 ? "#3f8f6b" : "#2b6e50",
      })),
    ];

    const handleDoubleClick = (e: MouseEvent) => {
      pushRipple(e.clientX, e.clientY, 1.0);
      let nearest: OrnamentalFish | null = null;
      let bestDist = 280;
      for (const f of fishes) {
        if (f.depth < 0.78) continue;
        const d = Math.hypot(f.x - e.clientX, f.y - e.clientY);
        if (d < bestDist) {
          bestDist = d;
          nearest = f;
        }
      }
      if (nearest && nearest.leapProgress === 0) {
        nearest.leapProgress = 0.01;
      }
    };

    window.addEventListener("dblclick", handleDoubleClick);

    const drawFish = (f: OrnamentalFish) => {
      const s = f.size;
      const isHero = f.species === "hero-guppy";
      const isPlaty = f.species === "platy";
      const wag1 = Math.sin(f.phase) * 0.16;
      const wag2 = Math.sin(f.phase - 0.75) * 0.28;
      const tailWag = Math.sin(f.phase - 1.35) * 0.42;
      const leapScale =
        f.leapProgress > 0 ? 1 + Math.sin(f.leapProgress * Math.PI) * 0.42 : 1;

      ctx.save();
      ctx.translate(f.x, f.y);
      ctx.rotate(f.angle);
      ctx.scale(leapScale, leapScale);

      ctx.globalAlpha = f.depth < 0.75 ? 0.56 : 0.96;

      // Soft pond-floor shadow offset by depth
      const shadowOffset = (1.25 - f.depth * 0.45) * (isHero ? 22 : 14);
      ctx.save();
      ctx.translate(shadowOffset * 0.75, shadowOffset);
      ctx.fillStyle = "rgba(1, 12, 8, 0.36)";
      ctx.beginPath();
      ctx.ellipse(-s * 0.15, 0, s * 1.05, s * 0.28, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Translucent feathered pectoral fins
      const finFlutter = Math.sin(f.phase * 1.3) * 0.24;
      const drawPectoral = (side: -1 | 1) => {
        ctx.save();
        ctx.translate(s * 0.18, side * s * 0.2);
        ctx.rotate(side * (0.58 - finFlutter));
        const pGrad = ctx.createLinearGradient(0, 0, 0, side * s * 0.42);
        pGrad.addColorStop(0, "rgba(186, 230, 253, 0.45)");
        pGrad.addColorStop(1, "rgba(255, 255, 255, 0.08)");
        ctx.fillStyle = pGrad;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.quadraticCurveTo(s * 0.16, side * s * 0.22, s * 0.04, side * s * 0.42);
        ctx.quadraticCurveTo(-s * 0.1, side * s * 0.24, 0, 0);
        ctx.fill();
        ctx.restore();
      };
      drawPectoral(-1);
      drawPectoral(1);

      // Flowing tail fin (translucent white-tipped koi tail for hero, spotted fan for guppies)
      ctx.save();
      ctx.translate(-s * 0.56, wag2 * s * 0.22);
      ctx.rotate(tailWag);

      const tailLen = isHero ? s * 0.92 : isPlaty ? s * 0.78 : s * 1.28;
      const tailSpread = isHero ? s * 0.52 : isPlaty ? s * 0.42 : s * 0.68;

      const tailGrad = ctx.createLinearGradient(-tailLen, 0, 0, 0);
      if (isHero) {
        tailGrad.addColorStop(0, "rgba(245, 239, 230, 0.78)");
        tailGrad.addColorStop(0.55, "rgba(224, 122, 47, 0.85)");
        tailGrad.addColorStop(1, "#b84a14");
      } else {
        tailGrad.addColorStop(0, f.tailColorB);
        tailGrad.addColorStop(0.55, f.tailColorA);
        tailGrad.addColorStop(1, f.bodyColor);
      }

      ctx.fillStyle = tailGrad;
      ctx.beginPath();
      if (isHero) {
        // Forked, flowing top-down koi/goldfish tail
        ctx.moveTo(0, -s * 0.08);
        ctx.quadraticCurveTo(-tailLen * 0.6, -tailSpread * 0.95, -tailLen, -tailSpread * 0.65);
        ctx.quadraticCurveTo(-tailLen * 0.65, 0, -tailLen, tailSpread * 0.65);
        ctx.quadraticCurveTo(-tailLen * 0.6, tailSpread * 0.95, 0, s * 0.08);
      } else if (!isPlaty) {
        ctx.moveTo(0, 0);
        ctx.bezierCurveTo(
          -tailLen * 0.38,
          -tailSpread * 0.82,
          -tailLen * 0.9,
          -tailSpread,
          -tailLen,
          -tailSpread * 0.55
        );
        ctx.quadraticCurveTo(-tailLen * 1.08, 0, -tailLen, tailSpread * 0.55);
        ctx.bezierCurveTo(
          -tailLen * 0.9,
          tailSpread,
          -tailLen * 0.38,
          tailSpread * 0.82,
          0,
          0
        );
      } else {
        ctx.moveTo(0, -s * 0.12);
        ctx.quadraticCurveTo(-tailLen * 0.92, -tailSpread, -tailLen, 0);
        ctx.quadraticCurveTo(-tailLen * 0.92, tailSpread, 0, s * 0.12);
      }
      ctx.closePath();
      ctx.fill();

      // Delicate radial fin rays
      ctx.strokeStyle = "rgba(255, 255, 255, 0.24)";
      ctx.lineWidth = isHero ? 1.0 : 0.65;
      ctx.beginPath();
      for (let r = -2; r <= 2; r++) {
        ctx.moveTo(-s * 0.08, 0);
        ctx.lineTo(-tailLen * 0.88, r * tailSpread * 0.22);
      }
      ctx.stroke();

      // Mosaic / leopard spots on guppy tail (matching uploaded guppy reference)
      if (!isPlaty) {
        ctx.fillStyle = f.spotColor;
        ctx.globalAlpha *= 0.68;
        const spots = isHero ? 14 : 7;
        for (let i = 0; i < spots; i++) {
          const t = (i + 1) / (spots + 1);
          const sx = -tailLen * (0.28 + t * 0.58);
          const sy = Math.sin(i * 2.3) * tailSpread * (0.22 + t * 0.45);
          ctx.beginPath();
          ctx.arc(sx, sy, isHero ? s * 0.032 : s * 0.038, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.restore();

      // Multi-segment sculpted body with S-curve undulation
      const bodyW = isHero ? s * 0.27 : isPlaty ? s * 0.31 : s * 0.23;
      const bodyGrad = ctx.createLinearGradient(-s * 0.6, -bodyW, s * 0.7, bodyW);
      if (isHero) {
        // Copper-orange & cream-white koi/goldfish coloration (Murk reference)
        bodyGrad.addColorStop(0, "#9a3b10");
        bodyGrad.addColorStop(0.32, "#c85a1c");
        bodyGrad.addColorStop(0.68, "#e07a2f");
        bodyGrad.addColorStop(1, "#b84a14");
      } else {
        bodyGrad.addColorStop(0, f.tailColorA);
        bodyGrad.addColorStop(0.32, f.bodyColor);
        bodyGrad.addColorStop(0.68, f.midColor);
        bodyGrad.addColorStop(1, f.bellyColor);
      }

      ctx.fillStyle = bodyGrad;
      ctx.beginPath();
      ctx.moveTo(s * 0.7, 0);
      ctx.bezierCurveTo(
        s * 0.48,
        -bodyW,
        0,
        -bodyW * 0.92 + wag1 * s * 0.16,
        -s * 0.6,
        wag2 * s * 0.22
      );
      ctx.bezierCurveTo(
        0,
        bodyW * 0.92 + wag1 * s * 0.16,
        s * 0.48,
        bodyW,
        s * 0.7,
        0
      );
      ctx.closePath();
      ctx.fill();

      // Organic cream-white dappled patches on hero koi
      if (isHero) {
        ctx.save();
        ctx.fillStyle = "rgba(245, 239, 230, 0.85)";
        ctx.beginPath();
        ctx.ellipse(-s * 0.12, -bodyW * 0.15 + wag1 * s * 0.08, s * 0.18, bodyW * 0.48, 0.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.ellipse(-s * 0.42, wag2 * s * 0.15, s * 0.1, bodyW * 0.35, -0.15, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Iridescent dorsal ridge highlight
      ctx.strokeStyle = "rgba(255, 255, 255, 0.42)";
      ctx.lineWidth = isHero ? 1.8 : 1.0;
      ctx.beginPath();
      ctx.moveTo(s * 0.45, -bodyW * 0.28);
      ctx.quadraticCurveTo(0, -bodyW * 0.42 + wag1 * s * 0.1, -s * 0.38, wag2 * s * 0.14);
      ctx.stroke();

      // Undulating dorsal fin
      ctx.save();
      ctx.fillStyle = f.tailColorA;
      ctx.globalAlpha *= 0.78;
      ctx.beginPath();
      ctx.moveTo(s * 0.1, wag1 * s * 0.08);
      ctx.quadraticCurveTo(-s * 0.18, -bodyW * 0.8 + wag2 * s * 0.2, -s * 0.38, wag2 * s * 0.18);
      ctx.quadraticCurveTo(-s * 0.12, wag1 * s * 0.1, s * 0.1, wag1 * s * 0.08);
      ctx.fill();
      ctx.restore();

      // Realistic eyes with iris & specular catchlight
      const eyeX = s * 0.5;
      const eyeY = bodyW * 0.44;
      const eyeR = isHero ? s * 0.068 : s * 0.072;
      ctx.fillStyle = "#090d0b";
      ctx.beginPath();
      ctx.arc(eyeX, -eyeY, eyeR, 0, Math.PI * 2);
      ctx.arc(eyeX, eyeY, eyeR, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "rgba(255, 255, 255, 0.85)";
      ctx.beginPath();
      ctx.arc(eyeX + eyeR * 0.25, -eyeY - eyeR * 0.2, eyeR * 0.34, 0, Math.PI * 2);
      ctx.arc(eyeX + eyeR * 0.25, eyeY - eyeR * 0.2, eyeR * 0.34, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    };

    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) * 0.001, 0.05);
      lastTime = now;

      ctx.clearRect(0, 0, width, height);

      const ptrX = pointerNormRef.current.x * width;
      const ptrY = pointerNormRef.current.y * height;

      for (const p of particles) {
        p.wobble += dt * 1.4;
        p.x += p.vx + Math.sin(p.wobble) * 0.12;
        p.y += p.vy;

        if (p.y < -10) p.y = height + 10;
        if (p.y > height + 10) p.y = -10;
        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;

        ctx.save();
        ctx.globalAlpha = p.alpha;
        if (p.kind === "bubble") {
          ctx.strokeStyle = p.shade;
          ctx.lineWidth = 0.8;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.stroke();
        } else {
          ctx.fillStyle = p.shade;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0.25, Math.PI * 2 - 0.25);
          ctx.lineTo(p.x, p.y);
          ctx.closePath();
          ctx.fill();
        }
        ctx.restore();
      }

      for (const f of fishes) {
        f.wanderTimer -= dt;
        if (f.wanderTimer <= 0) {
          f.targetAngle = f.angle + rand(-1.05, 1.05);
          f.wanderTimer = f.species === "hero-guppy" ? rand(2.4, 5.2) : rand(1.6, 4.2);
        }

        const margin = f.species === "hero-guppy" ? 110 : 70;
        if (f.x < margin) f.targetAngle = rand(-0.6, 0.6);
        else if (f.x > width - margin) f.targetAngle = Math.PI + rand(-0.6, 0.6);
        if (f.y < margin) f.targetAngle = Math.PI * 0.5 + rand(-0.6, 0.6);
        else if (f.y > height - margin)
          f.targetAngle = -Math.PI * 0.5 + rand(-0.6, 0.6);

        const dx = ptrX - f.x;
        const dy = ptrY - f.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 145 && dist > 1) {
          f.targetAngle = Math.atan2(-dy, -dx);
          f.speed = f.baseSpeed * 1.6;
        } else {
          f.speed += (f.baseSpeed - f.speed) * 0.04;
        }

        const diff = normalizeAngle(f.targetAngle - f.angle);
        f.angle = normalizeAngle(f.angle + diff * 0.042);

        f.x += Math.cos(f.angle) * f.speed * (dt * 60);
        f.y += Math.sin(f.angle) * f.speed * (dt * 60);
        f.phase += f.phaseSpeed * (f.speed / f.baseSpeed) * (dt * 60);

        if (f.leapProgress > 0) {
          f.leapProgress += dt * 1.35;
          if (f.leapProgress >= 1) {
            f.leapProgress = 0;
            pushRipple(f.x, f.y, 0.85);
          }
        }

        drawFish(f);
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("dblclick", handleDoubleClick);
    };
  }, [ripplesRef, pointerNormRef, startTimeRef]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[2] h-full w-full"
    />
  );
}
