"use client";

import React, { useEffect, useRef } from "react";
import type { WaterRipple } from "./PondWaterWebGL";

type Species = "hero-guppy" | "guppy" | "platy";

interface OrnamentalFish {
  x: number;
  y: number;
  angle: number;
  targetAngle: number;
  turnRate: number;
  speed: number;
  baseSpeed: number;
  targetSpeedMult: number;
  size: number;
  depth: number;
  species: Species;
  phase: number;
  phaseSpeed: number;
  rhythmPhase: number;
  rhythmSpeed: number;
  rhythmTimer: number;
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

const GUPPY_PALETTES = [
  {
    bodyColor: "#0ea5e9",
    midColor: "#2dd4bf",
    bellyColor: "#e0f2fe",
    tailColorA: "#f97316",
    tailColorB: "#fde047",
    spotColor: "#1e1b18",
  },
  {
    bodyColor: "#38bdf8",
    midColor: "#818cf8",
    bellyColor: "#e0e7ff",
    tailColorA: "#6366f1",
    tailColorB: "#c084fc",
    spotColor: "#0f172a",
  },
  {
    bodyColor: "#14b8a6",
    midColor: "#38bdf8",
    bellyColor: "#ccfbf1",
    tailColorA: "#ef4444",
    tailColorB: "#fb923c",
    spotColor: "#271313",
  },
  {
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

    const parent = canvas.parentElement;
    let width = parent?.clientWidth || window.innerWidth;
    let height = parent?.clientHeight || window.innerHeight;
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

    const heroFish: OrnamentalFish = {
      x: width * 0.55,
      y: height * 0.58,
      angle: -0.4,
      targetAngle: -0.4,
      turnRate: 0,
      speed: 0.9,
      baseSpeed: 0.92,
      targetSpeedMult: 1.0,
      size: width < 640 ? 40 : 54,
      depth: 1.0,
      species: "hero-guppy",
      phase: 0,
      phaseSpeed: 0.145,
      rhythmPhase: rand(0, Math.PI * 2),
      rhythmSpeed: 0.72,
      rhythmTimer: rand(2.4, 4.5),
      leapProgress: 0,
      wanderTimer: 2.8,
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
        const depth = isDeep ? rand(0.6, 0.75) : rand(0.86, 0.98);
        const baseSpeed = isDeep ? rand(0.55, 0.82) : rand(0.82, 1.25);

        return {
          x: rand(width * 0.1, width * 0.9),
          y: rand(height * 0.12, height * 0.88),
          angle: rand(-Math.PI, Math.PI),
          targetAngle: rand(-Math.PI, Math.PI),
          turnRate: 0,
          speed: baseSpeed,
          baseSpeed,
          targetSpeedMult: rand(0.85, 1.18),
          size: (species === "guppy" ? rand(18, 24) : rand(20, 26)) * depth,
          depth,
          species,
          phase: rand(0, Math.PI * 2),
          phaseSpeed: rand(0.145, 0.2),
          rhythmPhase: rand(0, Math.PI * 2),
          rhythmSpeed: rand(0.65, 1.15),
          rhythmTimer: rand(1.6, 4.2),
          leapProgress: 0,
          wanderTimer: rand(1.8, 4.2),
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

    let lastCursorRippleTime = 0;
    let lastCursorX = -9999;
    let lastCursorY = -9999;

    const handleCursorMove = (clientX: number, clientY: number) => {
      const rect = canvas.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;
      if (x < 0 || y < 0 || x > width || y > height) return;

      const now = performance.now();
      const dist = Math.hypot(x - lastCursorX, y - lastCursorY);
      if (now - lastCursorRippleTime > 45 && dist > 6) {
        lastCursorRippleTime = now;
        lastCursorX = x;
        lastCursorY = y;
        pushRipple(x, y, 0.48);
      }
    };

    const onWindowPointerMove = (e: PointerEvent) => {
      handleCursorMove(e.clientX, e.clientY);
    };
    const onWindowMouseMove = (e: MouseEvent) => {
      handleCursorMove(e.clientX, e.clientY);
    };

    window.addEventListener("pointermove", onWindowPointerMove, { passive: true });
    window.addEventListener("mousemove", onWindowMouseMove, { passive: true });
    window.addEventListener("dblclick", handleDoubleClick);

    const guppyImg = new Image();
    guppyImg.src = "/images/fish-guppy.png";
    const platyImg = new Image();
    platyImg.src = "/images/fish-platy.png";

    const drawSpriteFish = (
      f: OrnamentalFish,
      s: number,
      isShadow: boolean
    ) => {
      const isPlaty = f.species === "platy";
      const sprite = isPlaty ? platyImg : guppyImg;
      if (!sprite.complete || sprite.naturalWidth === 0) return false;

      // Both fish-guppy.png and fish-platy.png are oriented head-UP (y=0) to tail-DOWN (y=naturalHeight).
      // Rotate +90deg so the head faces +X (exact match with f.angle swimming direction).
      ctx.save();
      ctx.rotate(Math.PI * 0.5);

      const strips = 28;
      const h = s * 2.55; // head-to-tail length
      const w = h * (sprite.naturalWidth / sprite.naturalHeight);
      const sh = sprite.naturalHeight / strips;
      const dh = h / strips;
      const effort = Math.min(Math.max(f.speed / Math.max(f.baseSpeed, 0.2), 0.72), 1.9);
      const bendAmp = w * (isPlaty ? 0.16 : 0.22) * (0.85 + effort * 0.22);
      const turnBias = Math.max(-1, Math.min(1, f.turnRate * 14));

      const getBend = (tFromHead: number) => {
        // Subcarangiform / carangiform travelling wave + turn-coupled spine curvature
        const headLead = Math.sin(f.phase + 0.5) * w * 0.018 * (1 - tFromHead);
        const waveEnv = 0.08 + 0.92 * Math.pow(tFromHead, 1.55);
        const wave = Math.sin(f.phase - tFromHead * 4.2) * bendAmp * waveEnv;
        const turnCurve = -turnBias * w * 0.16 * (tFromHead * tFromHead);
        return headLead + wave + turnCurve;
      };

      if (isShadow) {
        for (let i = 0; i < strips; i++) {
          const tFromHead = i / (strips - 1);
          const bend = getBend(tFromHead);
          const dy = -h * 0.5 + i * dh;
          ctx.fillStyle = "rgba(1, 14, 10, 0.34)";
          ctx.beginPath();
          ctx.ellipse(
            bend,
            dy + dh * 0.5,
            w * 0.19 * (1 - tFromHead * 0.24),
            dh * 0.85,
            0,
            0,
            Math.PI * 2
          );
          ctx.fill();
        }
        ctx.restore();
        return true;
      }

      // Solid opaque backing silhouette along the exact same spine curve to eliminate
      // transparent/ghost-like holes in the PNG sprites while keeping all details intact.
      const backColor = isPlaty ? "#9a3412" : "#0c4a6e";
      ctx.save();
      ctx.globalAlpha = 0.96;
      ctx.fillStyle = backColor;
      for (let i = 1; i < strips - 4; i++) {
        const tFromHead = i / (strips - 1);
        const bend = getBend(tFromHead);
        const dy = -h * 0.5 + i * dh;
        const bodyRadius =
          isPlaty
            ? w * 0.155 * Math.sin(Math.pow(tFromHead, 0.82) * Math.PI)
            : w * 0.115 * Math.sin(Math.pow(tFromHead, 0.78) * Math.PI);
        if (bodyRadius > 0.5) {
          ctx.beginPath();
          ctx.ellipse(bend, dy + dh * 0.5, bodyRadius, dh * 0.95, 0, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.restore();

      // Solidify sprite opacity and richness while preserving original colors & details
      ctx.save();
      ctx.globalAlpha = 1.0;
      ctx.filter = "saturate(1.22) contrast(1.12)";
      const paddlePhase = f.phase * 1.15;
      const paddleStroke = Math.sin(paddlePhase);
      const paddleSweep = Math.cos(paddlePhase);
      const leftFinDrive = Math.max(0.45, 1 - turnBias * 0.55);
      const rightFinDrive = Math.max(0.45, 1 + turnBias * 0.55);

      for (let pass = 0; pass < 2; pass++) {
        for (let i = 0; i < strips; i++) {
          const tFromHead = i / (strips - 1);
          const bend = getBend(tFromHead);
          const sy = i * sh;
          const dy = -h * 0.5 + i * dh;

          // Natural pectoral fin rowing/sculling & asymmetric steering around shoulders
          if (tFromHead > 0.16 && tFromHead < 0.44) {
            const bandPos = (tFromHead - 0.16) / (0.44 - 0.16);
            const bandWeight = Math.sin(bandPos * Math.PI);
            const halfSW = sprite.naturalWidth * 0.5;
            const halfW = w * 0.5;

            // Keep center core body solid and seamlessly connected
            const coreFrac = 0.22;
            const coreSW = sprite.naturalWidth * coreFrac;
            const coreW = w * coreFrac;
            ctx.drawImage(
              sprite,
              halfSW - coreSW * 0.5,
              sy,
              coreSW,
              sh + 1.4,
              bend - coreW * 0.5,
              dy,
              coreW,
              dh + 1.2
            );

            // Left pectoral fin (rows backward/outward, stronger when turning right)
            const leftFlare = (1 + paddleStroke * 0.16 * leftFinDrive * bandWeight);
            const leftSweepY = paddleSweep * dh * 0.9 * leftFinDrive * bandWeight;
            const leftW = halfW * leftFlare;
            ctx.drawImage(
              sprite,
              0,
              sy,
              halfSW + 2,
              sh + 1.4,
              bend - leftW,
              dy + leftSweepY,
              leftW + 1,
              dh + 1.2
            );

            // Right pectoral fin (rows backward/outward, stronger when turning left)
            const rightFlare = (1 + paddleStroke * 0.16 * rightFinDrive * bandWeight);
            const rightSweepY = paddleSweep * dh * 0.9 * rightFinDrive * bandWeight;
            const rightW = halfW * rightFlare;
            ctx.drawImage(
              sprite,
              halfSW - 2,
              sy,
              halfSW + 2,
              sh + 1.4,
              bend - 1,
              dy + rightSweepY,
              rightW + 1,
              dh + 1.2
            );
          } else {
            ctx.drawImage(
              sprite,
              0,
              sy,
              sprite.naturalWidth,
              sh + 1.4,
              -w * 0.5 + bend,
              dy,
              w,
              dh + 1.2
            );
          }
        }
      }
      ctx.restore();

      ctx.restore();
      return true;
    };

    const drawFishShape = (
      f: OrnamentalFish,
      s: number,
      isShadow: boolean
    ) => {
      const isHero = f.species === "hero-guppy";
      const isPlaty = f.species === "platy";
      const bodyW = isPlaty ? s * 0.34 : isHero ? s * 0.25 : s * 0.24;
      const wag1 = Math.sin(f.phase) * (isPlaty ? 0.14 : 0.2);
      const wag2 = Math.sin(f.phase - 0.85) * (isPlaty ? 0.24 : 0.36);
      const wag3 = Math.sin(f.phase - 1.5) * (isPlaty ? 0.3 : 0.48);
      const finFlutter = Math.sin(f.phase * 1.15) * 0.14;

      if (isShadow) {
        ctx.fillStyle = "rgba(1, 14, 10, 0.36)";
        // Shadow tail
        ctx.beginPath();
        ctx.moveTo(-s * 0.34, wag1 * s * 0.12);
        ctx.quadraticCurveTo(
          -s * 0.72,
          -bodyW * 0.95 + wag2 * s * 0.2,
          -s * (isPlaty ? 0.82 : 1.05),
          -bodyW * (isPlaty ? 0.65 : 1.05) + wag3 * s * 0.22
        );
        ctx.quadraticCurveTo(
          -s * 0.78,
          wag3 * s * 0.22,
          -s * (isPlaty ? 0.82 : 1.05),
          bodyW * (isPlaty ? 0.65 : 1.05) + wag3 * s * 0.22
        );
        ctx.quadraticCurveTo(
          -s * 0.72,
          bodyW * 0.95 + wag2 * s * 0.2,
          -s * 0.34,
          wag1 * s * 0.12
        );
        ctx.closePath();
        ctx.fill();

        // Shadow body
        ctx.beginPath();
        ctx.moveTo(s * 0.72, 0);
        ctx.bezierCurveTo(
          s * 0.48,
          -bodyW,
          0,
          -bodyW * 0.95 + wag1 * s * 0.16,
          -s * 0.44,
          wag2 * s * 0.12
        );
        ctx.bezierCurveTo(
          0,
          bodyW * 0.95 + wag1 * s * 0.16,
          s * 0.48,
          bodyW,
          s * 0.72,
          0
        );
        ctx.closePath();
        ctx.fill();
        return;
      }

      // Pectoral fins (solid, vibrant accents)
      const pecColor = isPlaty ? f.tailColorA : f.bellyColor;
      ctx.save();
      ctx.fillStyle = pecColor;
      ctx.globalAlpha = 1.0;
      // Top pectoral fin
      ctx.beginPath();
      ctx.moveTo(s * 0.22, -bodyW * 0.62);
      ctx.quadraticCurveTo(
        s * 0.08,
        -bodyW * 1.48 - finFlutter * s * 0.28,
        -s * 0.14,
        -bodyW * 1.2 - finFlutter * s * 0.18
      );
      ctx.quadraticCurveTo(-s * 0.06, -bodyW * 0.68, s * 0.08, -bodyW * 0.48);
      ctx.closePath();
      ctx.fill();
      // Bottom pectoral fin
      ctx.beginPath();
      ctx.moveTo(s * 0.22, bodyW * 0.62);
      ctx.quadraticCurveTo(
        s * 0.08,
        bodyW * 1.48 + finFlutter * s * 0.28,
        -s * 0.14,
        bodyW * 1.2 + finFlutter * s * 0.18
      );
      ctx.quadraticCurveTo(-s * 0.06, bodyW * 0.68, s * 0.08, bodyW * 0.48);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      // Tail (broad vibrant fan tail for guppy, rounded crescent for platy)
      const tailLen = isPlaty ? s * 0.86 : isHero ? s * 1.18 : s * 1.08;
      const tailSpread = isPlaty ? bodyW * 0.85 : isHero ? bodyW * 1.55 : bodyW * 1.38;
      const tailGrad = ctx.createLinearGradient(
        -s * 0.34,
        0,
        -tailLen,
        wag3 * s * 0.24
      );
      tailGrad.addColorStop(0, f.bodyColor);
      tailGrad.addColorStop(0.45, f.tailColorA);
      tailGrad.addColorStop(1, f.tailColorB);

      ctx.fillStyle = tailGrad;
      ctx.beginPath();
      ctx.moveTo(-s * 0.3, wag1 * s * 0.1);
      ctx.quadraticCurveTo(
        -s * 0.68,
        -tailSpread * 0.82 + wag2 * s * 0.2,
        -tailLen,
        -tailSpread + wag3 * s * 0.24
      );
      ctx.quadraticCurveTo(
        -tailLen * 0.88,
        wag3 * s * 0.24,
        -tailLen,
        tailSpread + wag3 * s * 0.24
      );
      ctx.quadraticCurveTo(
        -s * 0.68,
        tailSpread * 0.82 + wag2 * s * 0.2,
        -s * 0.3,
        wag1 * s * 0.1
      );
      ctx.closePath();
      ctx.fill();

      // Subtle tail fin rays
      ctx.strokeStyle = "rgba(255,255,255,0.28)";
      ctx.lineWidth = isHero ? 1.1 : 0.7;
      for (const r of [-0.55, -0.2, 0.2, 0.55]) {
        ctx.beginPath();
        ctx.moveTo(-s * 0.34, wag1 * s * 0.1);
        ctx.quadraticCurveTo(
          -s * 0.66,
          r * tailSpread * 0.75 + wag2 * s * 0.18,
          -tailLen * 0.94,
          r * tailSpread + wag3 * s * 0.23
        );
        ctx.stroke();
      }

      // Main solid body with vibrant dorsal-to-tail gradient
      const bodyGrad = ctx.createLinearGradient(
        s * 0.74,
        -bodyW,
        -s * 0.45,
        bodyW
      );
      bodyGrad.addColorStop(0, f.bodyColor);
      bodyGrad.addColorStop(0.55, f.midColor);
      bodyGrad.addColorStop(1, f.tailColorA);

      ctx.fillStyle = bodyGrad;
      ctx.beginPath();
      ctx.moveTo(s * 0.72, 0);
      ctx.bezierCurveTo(
        s * 0.52,
        -bodyW * 1.05,
        -s * 0.02,
        -bodyW * 0.95 + wag1 * s * 0.16,
        -s * 0.44,
        wag2 * s * 0.12
      );
      ctx.bezierCurveTo(
        -s * 0.02,
        bodyW * 0.95 + wag1 * s * 0.16,
        s * 0.52,
        bodyW * 1.05,
        s * 0.72,
        0
      );
      ctx.closePath();
      ctx.fill();

      // Subtle belly highlight sheen
      const sheenGrad = ctx.createLinearGradient(s * 0.5, -bodyW * 0.6, s * 0.1, bodyW * 0.4);
      sheenGrad.addColorStop(0, "rgba(255,255,255,0.42)");
      sheenGrad.addColorStop(1, "rgba(255,255,255,0)");
      ctx.fillStyle = sheenGrad;
      ctx.beginPath();
      ctx.ellipse(s * 0.16, -bodyW * 0.18, s * 0.34, bodyW * 0.44, 0, 0, Math.PI * 2);
      ctx.fill();

      // Subtle scale arcs for realistic texture
      ctx.strokeStyle = "rgba(255,255,255,0.22)";
      ctx.lineWidth = isHero ? 0.9 : 0.6;
      const scaleRows = isHero ? 4 : 3;
      for (let row = 0; row < scaleRows; row++) {
        const sx = s * (0.28 - row * 0.16);
        const syOff = wag1 * s * 0.06 * row;
        ctx.beginPath();
        ctx.arc(sx, syOff, bodyW * 0.45, Math.PI * 0.62, Math.PI * 1.38);
        ctx.stroke();
      }

      // Characteristic species markings
      if (isHero || !isPlaty) {
        ctx.fillStyle = f.spotColor;
        ctx.beginPath();
        ctx.ellipse(-s * 0.14, -bodyW * 0.2 + wag1 * s * 0.08, s * 0.075, bodyW * 0.22, 0.25, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.ellipse(-s * 0.28, bodyW * 0.15 + wag1 * s * 0.1, s * 0.055, bodyW * 0.16, -0.2, 0, Math.PI * 2);
        ctx.fill();
      } else {
        // Platy dark tail-base crescent
        ctx.fillStyle = f.spotColor;
        ctx.beginPath();
        ctx.ellipse(-s * 0.28, wag1 * s * 0.08, s * 0.07, bodyW * 0.32, 0, 0, Math.PI * 2);
        ctx.fill();
      }

      // Dorsal fin ridge flowing with body bend
      ctx.save();
      ctx.fillStyle = f.tailColorA;
      ctx.globalAlpha = 1.0;
      ctx.beginPath();
      ctx.moveTo(s * 0.12, wag1 * s * 0.06);
      ctx.quadraticCurveTo(
        -s * 0.14,
        -bodyW * 0.72 + wag2 * s * 0.18,
        -s * 0.36,
        wag2 * s * 0.16
      );
      ctx.quadraticCurveTo(
        -s * 0.1,
        wag1 * s * 0.08,
        s * 0.12,
        wag1 * s * 0.06
      );
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      // Glossy top-down eyes with subtle rim and catchlight
      const eyeX = s * 0.52;
      const eyeY = bodyW * 0.44;
      const eyeR = isHero ? s * 0.068 : s * 0.076;
      for (const side of [-1, 1]) {
        const ey = side * eyeY;
        ctx.fillStyle = "#0b1110";
        ctx.beginPath();
        ctx.arc(eyeX, ey, eyeR, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "rgba(255,255,255,0.88)";
        ctx.beginPath();
        ctx.arc(eyeX + eyeR * 0.28, ey - side * eyeR * 0.22, eyeR * 0.34, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const drawFish = (f: OrnamentalFish) => {
      const s = f.species === "hero-guppy" ? f.size * 1.45 : f.size * 1.1;
      const leapScale =
        f.leapProgress > 0 ? 1 + Math.sin(f.leapProgress * Math.PI) * 0.38 : 1;
      const leapLift =
        f.leapProgress > 0 ? Math.sin(f.leapProgress * Math.PI) * 14 : 0;

      // Soft, tightly aligned shadow directly beneath each fish (no shift)
      ctx.save();
      ctx.translate(f.x + 2 + leapLift * 0.35, f.y + 5 + leapLift * 0.55);
      ctx.rotate(f.angle);
      ctx.scale(leapScale, leapScale);
      ctx.globalAlpha = 0.78;
      ctx.shadowBlur = 8;
      ctx.shadowColor = "rgba(1, 12, 8, 0.42)";
      if (!drawSpriteFish(f, s, true)) {
        drawFishShape(f, f.species === "hero-guppy" ? f.size * 1.15 : f.size, true);
      }
      ctx.restore();

      // Solid, full-opacity realistic fish facing its exact swimming direction
      ctx.save();
      ctx.translate(f.x, f.y);
      ctx.rotate(f.angle);
      ctx.scale(leapScale, leapScale);
      ctx.globalAlpha = 1.0;
      if (!drawSpriteFish(f, s, false)) {
        drawFishShape(f, f.species === "hero-guppy" ? f.size * 1.15 : f.size, false);
      }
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
          const turnSpan = f.species === "hero-guppy" ? 0.85 : 1.05;
          f.targetAngle = normalizeAngle(f.angle + rand(-turnSpan, turnSpan));
          f.wanderTimer =
            f.species === "hero-guppy" ? rand(2.2, 4.4) : rand(1.6, 3.8);
        }

        // Natural variation in swimming rhythm (burst-and-glide / cruising)
        f.rhythmTimer -= dt;
        if (f.rhythmTimer <= 0) {
          f.targetSpeedMult =
            f.species === "hero-guppy" ? rand(0.76, 1.32) : rand(0.72, 1.38);
          f.rhythmTimer =
            f.species === "hero-guppy" ? rand(1.8, 3.8) : rand(1.4, 3.2);
        }
        f.rhythmPhase += dt * f.rhythmSpeed;
        const rhythmWave = 1 + Math.sin(f.rhythmPhase) * 0.14;

        const margin = f.species === "hero-guppy" ? 115 : 75;
        if (f.x < margin) f.targetAngle = rand(-0.55, 0.55);
        else if (f.x > width - margin) f.targetAngle = Math.PI + rand(-0.55, 0.55);
        if (f.y < margin) f.targetAngle = Math.PI * 0.5 + rand(-0.55, 0.55);
        else if (f.y > height - margin)
          f.targetAngle = -Math.PI * 0.5 + rand(-0.55, 0.55);

        // Smooth elliptical repulsion zone around central headline
        const hCx = width * 0.5;
        const hCy = height * 0.5;
        const hRx = Math.min(width * 0.34, 340);
        const hRy = Math.min(height * 0.18, 120);
        const ex = (f.x - hCx) / hRx;
        const ey = (f.y - hCy) / hRy;
        const ellDist = Math.hypot(ex, ey);
        if (ellDist < 1.15 && ellDist > 0.001) {
          const awayAngle = Math.atan2(f.y - hCy, f.x - hCx);
          const steer = normalizeAngle(awayAngle - f.targetAngle);
          f.targetAngle = normalizeAngle(f.targetAngle + steer * 0.14);
        }

        // Gentle cursor avoidance with active burst acceleration
        const dx = ptrX - f.x;
        const dy = ptrY - f.y;
        const dist = Math.hypot(dx, dy);
        let desiredSpeed = f.baseSpeed * f.targetSpeedMult * rhythmWave;
        if (dist < 145 && dist > 1) {
          f.targetAngle = Math.atan2(-dy, -dx);
          desiredSpeed = f.baseSpeed * 1.72;
        }

        // Smooth acceleration & deceleration toward desired speed
        const speedLerp = desiredSpeed > f.speed ? 0.06 : 0.035;
        f.speed += (desiredSpeed - f.speed) * (1 - Math.pow(1 - speedLerp, dt * 60));

        // Smooth, damped turning with zero sudden rotations
        const diff = normalizeAngle(f.targetAngle - f.angle);
        const maxTurnRate = f.species === "hero-guppy" ? 0.034 : 0.046;
        const desiredTurnRate = Math.max(-maxTurnRate, Math.min(maxTurnRate, diff * 0.06));
        f.turnRate += (desiredTurnRate - f.turnRate) * (1 - Math.pow(1 - 0.1, dt * 60));
        f.angle = normalizeAngle(f.angle + f.turnRate * (dt * 60));

        // Connect tail-beat phase directly to forward propulsion
        const effort = Math.max(0.65, f.speed / Math.max(f.baseSpeed, 0.2));
        f.phase += f.phaseSpeed * (0.72 + effort * 0.58) * (dt * 60);
        const thrustPulse = 1 + Math.sin(f.phase * 2) * 0.08 * Math.min(effort, 1.6);

        f.x += Math.cos(f.angle) * f.speed * thrustPulse * (dt * 60);
        f.y += Math.sin(f.angle) * f.speed * thrustPulse * (dt * 60);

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
      window.removeEventListener("pointermove", onWindowPointerMove);
      window.removeEventListener("mousemove", onWindowMouseMove);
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
