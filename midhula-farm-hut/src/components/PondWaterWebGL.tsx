"use client";

import React, { useEffect, useRef } from "react";

export interface WaterRipple {
  x: number;
  y: number;
  time: number;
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
  uniform vec4 u_ripples[12];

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

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p = rot * p * 2.02;
      a *= 0.5;
    }
    return v;
  }

  // Irregular, domain-warped caustic pattern
  float causticLayer(vec2 uv, float t) {
    vec2 warp = vec2(
      fbm(uv * 0.75 + vec2(t * 0.18, -t * 0.12)),
      fbm(uv * 0.75 + vec2(-t * 0.14, t * 0.16) + 4.3)
    );
    vec2 wUv = uv + (warp - 0.5) * 1.35;

    vec2 i = floor(wUv);
    vec2 f = fract(wUv);
    float minDist1 = 1.0;
    float minDist2 = 1.0;

    for (int y = -1; y <= 1; y++) {
      for (int x = -1; x <= 1; x++) {
        vec2 neighbor = vec2(float(x), float(y));
        vec2 point = hash22(i + neighbor);
        point = 0.5 + 0.44 * sin(t + 6.2831 * point);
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
    return pow(clamp(1.0 - edge * 2.4, 0.0, 1.0), 3.4);
  }

  void main() {
    float aspect = u_resolution.x / max(u_resolution.y, 1.0);
    vec2 uv = v_uv;
    vec2 aspectUv = vec2(uv.x * aspect, uv.y);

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

    float t = u_time * 0.3;
    vec2 drift1 = vec2(t * 0.12, -t * 0.08);
    vec2 drift2 = vec2(-t * 0.09, t * 0.11);

    // Irregular flowing caustics
    float c1 = causticLayer(pUv * 3.4 + drift1, u_time * 0.55);
    float c2 = causticLayer(pUv * 5.1 + drift2 + vec2(3.1, 1.7), u_time * 0.44);
    float caustics = c1 * 0.58 + c2 * 0.46;

    // Soft underwater light rays from upper-left
    float rayCoord = aspectUv.x * 0.45 + uv.y * 0.85;
    float rays = fbm(vec2(rayCoord * 3.2 + u_time * 0.08, uv.y * 1.4));
    float rayMask = smoothstep(0.1, 0.95, uv.y) * smoothstep(1.35, 0.05, aspectUv.x * 0.45);
    float lightRays = smoothstep(0.42, 0.78, rays) * rayMask * 0.16;

    // Deep emerald & forest-green pond base with subtle depth shadows
    vec3 deepForest = vec3(0.014, 0.082, 0.064);
    vec3 midEmerald = vec3(0.035, 0.175, 0.132);
    vec3 sunEmerald = vec3(0.068, 0.275, 0.195);

    float centerGlow = 1.0 - length((uv - vec2(0.48, 0.54)) * vec2(1.12, 1.22));
    centerGlow = clamp(centerGlow, 0.0, 1.0);
    float depthNoise = fbm(pUv * 1.8 + drift1 * 0.4);

    vec3 water = mix(deepForest, midEmerald, smoothstep(0.0, 0.85, centerGlow + (depthNoise - 0.5) * 0.3));
    water = mix(water, sunEmerald, smoothstep(0.42, 1.0, centerGlow) * 0.42);

    // Warm-emerald caustics
    vec3 causticColor = vec3(0.42, 0.78, 0.56);
    water += causticColor * caustics * (0.14 + 0.12 * centerGlow);

    // Soft underwater lighting & surface sky reflection
    water += vec3(0.36, 0.74, 0.56) * lightRays;
    float skyRefl = smoothstep(0.55, 0.95, fbm(pUv * 2.2 - drift2 * 0.6));
    water += vec3(0.28, 0.55, 0.46) * skyRefl * 0.06;

    // Ripple specular highlight
    water += vec3(0.68, 0.92, 0.78) * rippleHighlight * 0.45;

    // Subtle cursor-proximity surface shimmer
    vec2 ptrUv = vec2(u_pointer.x * aspect, 1.0 - u_pointer.y);
    float ptrDist = length(vec2(aspectUv.x, uv.y) - ptrUv);
    float ptrGlow = exp(-ptrDist * 5.5) * 0.06;
    water += vec3(0.45, 0.82, 0.62) * ptrGlow;

    // Gentle edge vignette for cinematic depth
    float vig = smoothstep(1.38, 0.32, length((uv - 0.5) * vec2(1.28, 1.15)));
    water *= mix(0.58, 1.0, vig);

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
