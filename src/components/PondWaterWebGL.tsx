"use client";

import React, { useEffect, useRef } from "react";

export interface WaterRipple {
  x: number; // normalized 0..1
  y: number; // normalized 0..1
  time: number; // start time in seconds
  strength: number;
}

interface PondWaterWebGLProps {
  ripplesRef: React.MutableRefObject<WaterRipple[]>;
  pointerNormRef: React.MutableRefObject<{ x: number; y: number }>;
}

const VERTEX_SHADER = `
  attribute vec2 a_position;
  varying vec2 v_uv;
  void main() {
    v_uv = a_position * 0.5 + 0.5;
    gl_Position = vec4(a_position, 0.0, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  precision highp float;
  varying vec2 v_uv;

  uniform float u_time;
  uniform vec2 u_resolution;
  uniform vec2 u_pointer;
  uniform vec4 u_ripples[12]; // xy = pos (0..1), z = startTime, w = strength

  // Hash & 2D noise for organic water movement
  vec2 hash22(vec2 p) {
    p = vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)));
    return fract(sin(p) * 43758.5453);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    float a = dot(hash22(i + vec2(0.0, 0.0)) - 0.5, f - vec2(0.0, 0.0));
    float b = dot(hash22(i + vec2(1.0, 0.0)) - 0.5, f - vec2(1.0, 0.0));
    float c = dot(hash22(i + vec2(0.0, 1.0)) - 0.5, f - vec2(0.0, 1.0));
    float d = dot(hash22(i + vec2(1.0, 1.0)) - 0.5, f - vec2(1.0, 1.0));
    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y) + 0.5;
  }

  // Cellular / Voronoi caustic pattern
  float causticLayer(vec2 uv, float t) {
    vec2 i = floor(uv);
    vec2 f = fract(uv);
    float minDist1 = 1.0;
    float minDist2 = 1.0;

    for (int y = -1; y <= 1; y++) {
      for (int x = -1; x <= 1; x++) {
        vec2 neighbor = vec2(float(x), float(y));
        vec2 point = hash22(i + neighbor);
        point = 0.5 + 0.42 * sin(t + 6.2831 * point);
        vec2 diff = neighbor + point - f;
        float dist = length(diff);
        if (dist < minDist1) {
          minDist2 = minDist1;
          minDist1 = dist;
        } else if (dist < minDist2) {
          minDist2 = dist;
        }
      }
    }
    float edge = minDist2 - minDist1;
    return pow(clamp(1.0 - edge * 2.2, 0.0, 1.0), 3.2);
  }

  void main() {
    float aspect = u_resolution.x / max(u_resolution.y, 1.0);
    vec2 uv = v_uv;
    vec2 aspectUv = vec2(uv.x * aspect, uv.y);

    // Compute interactive ripple displacement
    vec2 rippleOffset = vec2(0.0);
    float rippleHighlight = 0.0;

    for (int i = 0; i < 12; i++) {
      vec4 r = u_ripples[i];
      if (r.w > 0.001) {
        float age = u_time - r.z;
        if (age > 0.0 && age < 2.8) {
          vec2 rPos = vec2(r.x * aspect, 1.0 - r.y);
          vec2 delta = vec2(aspectUv.x, uv.y) - rPos;
          float dist = length(delta);
          float radius = age * 0.28;
          float band = exp(-pow((dist - radius) * 26.0, 2.0));
          float decay = (1.0 - age / 2.8) * r.w;
          float wave = sin((dist - radius) * 55.0) * band * decay;
          vec2 dir = dist > 0.0001 ? delta / dist : vec2(0.0);
          rippleOffset += dir * wave * 0.012;
          rippleHighlight += max(0.0, wave) * 0.35;
        }
      }
    }

    vec2 pUv = aspectUv + rippleOffset;

    // Slow organic surface drift
    float t = u_time * 0.35;
    vec2 drift1 = vec2(t * 0.14, -t * 0.09);
    vec2 drift2 = vec2(-t * 0.11, t * 0.12);

    // Dual-layer caustics
    float c1 = causticLayer(pUv * 4.2 + drift1, u_time * 0.65);
    float c2 = causticLayer(pUv * 6.5 + drift2 + vec2(3.1, 1.7), u_time * 0.52);
    float caustics = c1 * 0.62 + c2 * 0.48;

    // Subtle underwater light rays from top-left
    float rayAngle = (aspectUv.x * 0.55 + uv.y * 0.85);
    float rays = sin(rayAngle * 7.0 + u_time * 0.3) * 0.5 + 0.5;
    rays *= sin(rayAngle * 13.0 - u_time * 0.22) * 0.5 + 0.5;
    float rayMask = smoothstep(0.15, 0.95, uv.y) * smoothstep(1.3, 0.1, aspectUv.x * 0.5);
    float lightRays = rays * rayMask * 0.14;

    // Deep emerald & forest-green pond base
    vec3 deepForest = vec3(0.016, 0.095, 0.075);   // #041813
    vec3 midEmerald = vec3(0.038, 0.185, 0.142);   // #0a2f24
    vec3 sunEmerald = vec3(0.075, 0.285, 0.205);   // #134934

    // Depth gradient: brighter near upper-center, deeper toward edges
    float centerGlow = 1.0 - length((uv - vec2(0.48, 0.55)) * vec2(1.15, 1.25));
    centerGlow = clamp(centerGlow, 0.0, 1.0);
    float n = noise(pUv * 2.5 + drift1 * 0.5);

    vec3 water = mix(deepForest, midEmerald, smoothstep(0.0, 0.85, centerGlow + (n - 0.5) * 0.25));
    water = mix(water, sunEmerald, smoothstep(0.45, 1.0, centerGlow) * 0.45);

    // Add warm-emerald caustics
    vec3 causticColor = vec3(0.42, 0.78, 0.56);
    water += causticColor * caustics * (0.16 + 0.12 * centerGlow);

    // Add soft sunlight rays
    water += vec3(0.35, 0.72, 0.54) * lightRays;

    // Add ripple specular highlight
    water += vec3(0.68, 0.92, 0.78) * rippleHighlight * 0.45;

    // Subtle cursor-proximity surface shimmer
    vec2 ptrUv = vec2(u_pointer.x * aspect, 1.0 - u_pointer.y);
    float ptrDist = length(vec2(aspectUv.x, uv.y) - ptrUv);
    float ptrGlow = exp(-ptrDist * 5.5) * 0.06;
    water += vec3(0.45, 0.82, 0.62) * ptrGlow;

    // Gentle edge vignette for cinematic depth
    float vig = smoothstep(1.35, 0.35, length((uv - 0.5) * vec2(1.3, 1.15)));
    water *= mix(0.62, 1.0, vig);

    gl_FragColor = vec4(water, 1.0);
  }
`;

export function PondWaterWebGL({
  ripplesRef,
  pointerNormRef,
}: PondWaterWebGLProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext("webgl", {
      alpha: false,
      antialias: false,
      powerPreference: "high-performance",
    });
    if (!gl) return;

    const compileShader = (type: number, source: string) => {
      const shader = gl.createShader(type);
      if (!shader) return null;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        gl.deleteShader(shader);
        return null;
      }
      return shader;
    };

    const vs = compileShader(gl.VERTEX_SHADER, VERTEX_SHADER);
    const fs = compileShader(gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vs || !fs) return;

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;

    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const posLoc = gl.getAttribLocation(program, "a_position");
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    const timeLoc = gl.getUniformLocation(program, "u_time");
    const resLoc = gl.getUniformLocation(program, "u_resolution");
    const ptrLoc = gl.getUniformLocation(program, "u_pointer");
    const ripplesLoc = gl.getUniformLocation(program, "u_ripples");

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const w = Math.floor(window.innerWidth * dpr);
      const h = Math.floor(window.innerHeight * dpr);
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
      }
    };

    resize();
    window.addEventListener("resize", resize);

    let rafId = 0;
    const startTime = performance.now();
    const rippleData = new Float32Array(12 * 4);

    const render = (now: number) => {
      const t = (now - startTime) * 0.001;
      gl.uniform1f(timeLoc, t);
      gl.uniform2f(resLoc, canvas.width, canvas.height);
      gl.uniform2f(ptrLoc, pointerNormRef.current.x, pointerNormRef.current.y);

      const active = ripplesRef.current;
      for (let i = 0; i < 12; i++) {
        const r = active[i];
        if (r && t - r.time < 2.8) {
          rippleData[i * 4 + 0] = r.x;
          rippleData[i * 4 + 1] = r.y;
          rippleData[i * 4 + 2] = r.time;
          rippleData[i * 4 + 3] = r.strength;
        } else {
          rippleData[i * 4 + 3] = 0;
        }
      }
      gl.uniform4fv(ripplesLoc, rippleData);

      gl.drawArrays(gl.TRIANGLES, 0, 6);
      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      gl.deleteBuffer(buffer);
    };
  }, [ripplesRef, pointerNormRef]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
