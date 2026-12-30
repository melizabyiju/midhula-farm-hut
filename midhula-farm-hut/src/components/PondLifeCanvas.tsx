"use client";

import React, { useEffect, useRef } from "react";
import type { WaterRipple } from "./PondWaterWebGL";

type Species = "guppy" | "platy";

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
  leapCooldown: number;
  wanderTimer: number;
  bodyColor: string;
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

const GUPPY_PALETTES = [
  {
    bodyColor: "#38bdf8",
    bellyColor: "#e0f2fe",
    tailColorA: "#f97316",
    tailColorB: "#fbbf24",
    spotColor: "#1e293b",
  },
  {
    bodyColor: "#818cf8",
    bellyColor: "#e0e7ff",
    tailColorA: "#ec4899",
    tailColorB: "#f43f5e",
    spotColor: "#312e81",
  },
  {
    bodyColor: "#2dd4bf",
    bellyColor: "#ccfbf1",
    tailColorA: "#3b82f6",
    tailColorB: "#a855f7",
    spotColor: "#0f172a",
  },
  {
    bodyColor: "#fbbf24",
    bellyColor: "#fef3c7",
    tailColorA: "#ef4444",
    tailColorB: "#f97316",
    spotColor: "#451a03",
  },
];

const PLATY_PALETTES = [
  {
    bodyColor: "#f97316",
    bellyColor: "#fed7aa",
    tailColorA: "#ea580c",
    tailColorB: "#1c1917",
    spotColor: "#292524",
  },
  {
    bodyColor: "#ef4444",
    bellyColor: "#fecaca",
    tailColorA: "#dc2626",
    tailColorB: "#fb923c",
    spotColor: "#450a0a",
  },
  {
    bodyColor: "#38bdf8",
    bellyColor: "#bae6fd",
    tailColorA: "#0284c7",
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

    const fishCount = width < 640 ? 9 : 14;
    const fishes: OrnamentalFish[] = Array.from({ length: fishCount }, (_, i) => {
      const isDeep = i < Math.floor(fishCount * 0.38);
      const species: Species = i % 3 === 0 ? "platy" : "guppy";
      const palette =
        species === "guppy"
          ? GUPPY_PALETTES[i % GUPPY_PALETTES.length]
          : PLATY_PALETTES[i % PLATY_PALETTES.length];
      const depth = isDeep ? rand(0.55, 0.72) : rand(0.84, 1.0);
      const baseSpeed = isDeep ? rand(0.42, 0.68) : rand(0.7, 1.15);

      return {
        x: rand(width * 0.1, width * 0.9),
        y: rand(height * 0.12, height * 0.88),
        angle: rand(-Math.PI, Math.PI),
        targetAngle: rand(-Math.PI, Math.PI),
        speed: baseSpeed,
        baseSpeed,
        size: (species === "guppy" ? rand(17, 23) : rand(20, 26)) * depth,
        depth,
        species,
        phase: rand(0, Math.PI * 2),
        phaseSpeed: rand(0.11, 0.17),
        leapProgress: 0,
        leapCooldown: rand(2, 8),
        wanderTimer: rand(1.5, 4.5),
        ...palette,
      };
    });

    // Sort by depth so deeper fish render first
    fishes.sort((a, b) => a.depth - b.depth);

    const particles: FloatingParticle[] = [
      ...Array.from({ length: 24 }, () => ({
        x: rand(0, width),
        y: rand(0, height),
        r: rand(1.2, 2.8),
        vx: rand(-0.08, 0.08),
        vy: rand(-0.22, -0.06),
        alpha: rand(0.14, 0.38),
        wobble: rand(0, Math.PI * 2),
        kind: "bubble" as const,
        shade: "#d1fae5",
      })),
      ...Array.from({ length: 18 }, () => ({
        x: rand(0, width),
        y: rand(0, height),
        r: rand(2.2, 4.6),
        vx: rand(-0.06, 0.09),
        vy: rand(-0.05, 0.05),
        alpha: rand(0.35, 0.65),
        wobble: rand(0, Math.PI * 2),
        kind: "duckweed" as const,
        shade: Math.random() > 0.5 ? "#3f8f6b" : "#2b6e50",
      })),
    ];

    const handleDoubleClick = (e: MouseEvent) => {
      pushRipple(e.clientX, e.clientY, 1.0);
      // Nearest surface fish leaps
      let nearest: OrnamentalFish | null = null;
      let bestDist = 260;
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
      const wag = Math.sin(f.phase) * 0.28;
      const tailWag = Math.sin(f.phase - 0.9) * 0.42;
      const leapScale =
        f.leapProgress > 0 ? 1 + Math.sin(f.leapProgress * Math.PI) * 0.45 : 1;

      ctx.save();
      ctx.translate(f.x, f.y);
      ctx.rotate(f.angle);
      ctx.scale(leapScale, leapScale);

      // Depth-based atmospheric tinting
      ctx.globalAlpha = f.depth < 0.75 ? 0.58 : 0.94;

      // Soft pond-floor shadow
      ctx.save();
      ctx.translate(10 * (1.2 - f.depth * 0.4), 14 * (1.2 - f.depth * 0.4));
      ctx.fillStyle = "rgba(2, 14, 10, 0.34)";
      ctx.beginPath();
      ctx.ellipse(-s * 0.1, 0, s * 0.95, s * 0.28, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Pectoral fins (translucent, fluttering)
      const finFlutter = Math.sin(f.phase * 1.4) * 0.22;
      ctx.fillStyle = "rgba(255, 255, 255, 0.26)";
      ctx.save();
      ctx.translate(s * 0.15, -s * 0.22);
      ctx.rotate(-0.55 + finFlutter);
      ctx.beginPath();
      ctx.ellipse(0, -s * 0.22, s * 0.14, s * 0.26, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      ctx.save();
      ctx.translate(s * 0.15, s * 0.22);
      ctx.rotate(0.55 - finFlutter);
      ctx.beginPath();
      ctx.ellipse(0, s * 0.22, s * 0.14, s * 0.26, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Flowing tail fin
      ctx.save();
      ctx.translate(-s * 0.55, wag * s * 0.18);
      ctx.rotate(tailWag);

      const tailGrad = ctx.createLinearGradient(-s * 1.15, 0, 0, 0);
      tailGrad.addColorStop(0, f.tailColorB);
      tailGrad.addColorStop(0.55, f.tailColorA);
      tailGrad.addColorStop(1, f.bodyColor);

      ctx.fillStyle = tailGrad;
      ctx.beginPath();
      if (f.species === "guppy") {
        // Fan / delta guppy tail
        ctx.moveTo(0, 0);
        ctx.bezierCurveTo(
          -s * 0.45,
          -s * 0.55,
          -s * 1.05,
          -s * 0.65,
          -s * 1.15,
          -s * 0.38
        );
        ctx.quadraticCurveTo(-s * 1.25, 0, -s * 1.15, s * 0.38);
        ctx.bezierCurveTo(-s * 1.05, s * 0.65, -s * 0.45, s * 0.55, 0, 0);
      } else {
        // Rounded crescent platy tail
        ctx.moveTo(0, -s * 0.12);
        ctx.quadraticCurveTo(-s * 0.72, -s * 0.42, -s * 0.78, 0);
        ctx.quadraticCurveTo(-s * 0.72, s * 0.42, 0, s * 0.12);
      }
      ctx.closePath();
      ctx.fill();

      // Subtle tail fin rays
      ctx.strokeStyle = "rgba(255,255,255,0.22)";
      ctx.lineWidth = 0.7;
      ctx.beginPath();
      ctx.moveTo(-s * 0.1, 0);
      ctx.lineTo(-s * 0.9, -s * 0.22);
      ctx.moveTo(-s * 0.1, 0);
      ctx.lineTo(-s * 0.95, 0);
      ctx.moveTo(-s * 0.1, 0);
      ctx.lineTo(-s * 0.9, s * 0.22);
      ctx.stroke();
      ctx.restore();

      // Sculpted body with iridescent gradient
      const bodyGrad = ctx.createLinearGradient(-s * 0.6, -s * 0.3, s * 0.65, s * 0.3);
      bodyGrad.addColorStop(0, f.tailColorA);
      bodyGrad.addColorStop(0.35, f.bodyColor);
      bodyGrad.addColorStop(0.8, f.bellyColor);
      bodyGrad.addColorStop(1, f.bodyColor);

      ctx.fillStyle = bodyGrad;
      ctx.beginPath();
      const bodyWidth = f.species === "platy" ? s * 0.32 : s * 0.24;
      ctx.moveTo(s * 0.68, 0);
      ctx.bezierCurveTo(
        s * 0.45,
        -bodyWidth,
        -s * 0.2,
        -bodyWidth * 0.95 + wag * s * 0.1,
        -s * 0.6,
        wag * s * 0.16
      );
      ctx.bezierCurveTo(
        -s * 0.2,
        bodyWidth * 0.95 + wag * s * 0.1,
        s * 0.45,
        bodyWidth,
        s * 0.68,
        0
      );
      ctx.closePath();
      ctx.fill();

      // Dorsal ridge specular highlight
      ctx.strokeStyle = "rgba(255, 255, 255, 0.38)";
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.moveTo(s * 0.42, -bodyWidth * 0.32);
      ctx.quadraticCurveTo(0, -bodyWidth * 0.45, -s * 0.35, wag * s * 0.1);
      ctx.stroke();

      // Eyes
      ctx.fillStyle = "#090d0b";
      ctx.beginPath();
      ctx.arc(s * 0.48, -bodyWidth * 0.42, s * 0.065, 0, Math.PI * 2);
      ctx.arc(s * 0.48, bodyWidth * 0.42, s * 0.065, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "rgba(255,255,255,0.75)";
      ctx.beginPath();
      ctx.arc(s * 0.5, -bodyWidth * 0.44, s * 0.022, 0, Math.PI * 2);
      ctx.arc(s * 0.5, bodyWidth * 0.4, s * 0.022, 0, Math.PI * 2);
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

      // Update & draw floating particles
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

      // Update & draw fish
      for (const f of fishes) {
        f.wanderTimer -= dt;
        if (f.wanderTimer <= 0) {
          f.targetAngle = f.angle + rand(-1.1, 1.1);
          f.wanderTimer = rand(1.6, 4.2);
        }

        // Gentle boundary steering
        const margin = 70;
        if (f.x < margin) f.targetAngle = rand(-0.6, 0.6);
        else if (f.x > width - margin) f.targetAngle = Math.PI + rand(-0.6, 0.6);
        if (f.y < margin) f.targetAngle = Math.PI * 0.5 + rand(-0.6, 0.6);
        else if (f.y > height - margin)
          f.targetAngle = -Math.PI * 0.5 + rand(-0.6, 0.6);

        // Cursor interaction: gentle curiosity or darting away if very close
        const dx = ptrX - f.x;
        const dy = ptrY - f.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 140 && dist > 1) {
          const awayAngle = Math.atan2(-dy, -dx);
          f.targetAngle = awayAngle;
          f.speed = f.baseSpeed * 1.65;
        } else {
          f.speed += (f.baseSpeed - f.speed) * 0.04;
        }

        const diff = normalizeAngle(f.targetAngle - f.angle);
        f.angle = normalizeAngle(f.angle + diff * 0.045);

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
