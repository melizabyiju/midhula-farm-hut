"use client";

import React, { useEffect, useRef } from "react";

interface PondDepthLayerProps {
  pointerNormRef: React.MutableRefObject<{ x: number; y: number }>;
  startTimeRef?: React.MutableRefObject<number>;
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

  vec2 hash22(vec2 p) {
    vec3 p3 = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973));
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.xx + p3.yz) * p3.zy);
  }

  float hash21(vec2 p) {
    vec3 p3 = fract(vec3(p.xyx) * 0.1031);
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.x + p3.y) * p3.z);
  }

  // Fast loop-free analytical wave-interference caustics
  float causticLayer(vec2 p, float t) {
    vec2 a = p * 2.1 + vec2(sin(p.y * 1.7 + t * 0.6), cos(p.x * 1.5 - t * 0.5)) * 0.65;
    vec2 b = p * 2.7 + vec2(cos(p.y * 1.9 - t * 0.45), sin(p.x * 2.1 + t * 0.55)) * 0.55;
    float w1 = abs(sin(a.x + sin(a.y + t * 0.4)));
    float w2 = abs(cos(b.y + cos(b.x - t * 0.35)));
    float ridge = 1.0 - min(w1, w2);
    return pow(clamp(ridge, 0.0, 1.0), 4.0);
  }

  // Soft value noise for organic ray & scattering modulation
  float valueNoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    float a = hash21(i);
    float b = hash21(i + vec2(1.0, 0.0));
    float c = hash21(i + vec2(0.0, 1.0));
    float d = hash21(i + vec2(1.0, 1.0));
    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
  }

  // Subtle suspended underwater light motes (two depth planes)
  float lightMotes(vec2 uv, float scale, float t, vec2 drift) {
    vec2 p = uv * scale + drift;
    vec2 id = floor(p);
    vec2 gv = fract(p) - 0.5;
    float rnd = hash21(id);
    if (rnd < 0.72) return 0.0;
    vec2 offset = vec2(
      sin(t * 0.45 + rnd * 19.0),
      cos(t * 0.38 + rnd * 31.0)
    ) * 0.28;
    float d = length(gv - offset);
    float size = mix(0.025, 0.065, fract(rnd * 13.7));
    float twinkle = 0.55 + 0.45 * sin(t * 0.9 + rnd * 47.0);
    return smoothstep(size, 0.0, d) * twinkle;
  }

  void main() {
    float aspect = u_resolution.x / max(u_resolution.y, 1.0);
    vec2 uv = v_uv;
    vec2 aspectUv = vec2(uv.x * aspect, uv.y);

    // Gentle autonomous sway + smooth pointer parallax
    vec2 autoSway = vec2(
      sin(u_time * 0.22) * 0.012,
      cos(u_time * 0.17) * 0.008
    );
    vec2 ptrOffset = (vec2(u_pointer.x, 1.0 - u_pointer.y) - 0.5) * 0.032 + autoSway;

    // 1. Natural 3D underwater depth gradient (subtle absorption at depth & edges)
    float depthFromSurface = clamp(1.0 - uv.y, 0.0, 1.0);
    float edgeDist = length((uv - vec2(0.5, 0.52)) * vec2(1.18, 1.08));
    float edgeShade = smoothstep(0.32, 1.15, edgeDist);
    float depthAlpha = clamp(depthFromSurface * 0.14 + edgeShade * 0.14, 0.0, 0.24);
    vec3 depthColor = vec3(0.008, 0.052, 0.042);

    // 2. Soft volumetric sunlight rays (god rays) penetrating from top-center-right
    vec2 sunOrigin = vec2((0.58 + ptrOffset.x * 1.1) * aspect, 1.24 + ptrOffset.y * 0.6);
    vec2 toFrag = aspectUv - sunOrigin;
    float rayDist = length(toFrag);
    float rayAngle = atan(toFrag.y, toFrag.x);

    // Fanning cone centered downward-left from top entry
    float coneCenter = -1.68;
    float coneSpread = smoothstep(0.95, 0.08, abs(rayAngle - coneCenter));

    // Multi-frequency animated shafts
    float n1 = valueNoise(vec2(rayAngle * 9.0 + u_time * 0.11, rayDist * 1.4 - u_time * 0.09));
    float n2 = valueNoise(vec2(rayAngle * 18.0 - u_time * 0.08, rayDist * 2.2 + u_time * 0.06));
    float shaftWave =
      0.5 + 0.5 * sin(rayAngle * 19.0 + u_time * 0.26 + n1 * 2.2) *
                  cos(rayAngle * 11.0 - u_time * 0.19 + n2 * 1.6);
    float fineShaft =
      0.5 + 0.5 * sin(rayAngle * 34.0 - u_time * 0.31 + n2 * 2.8);

    float depthFade = smoothstep(0.04, 0.92, uv.y) * exp(-rayDist * 0.85);
    float godRays = (shaftWave * 0.68 + fineShaft * 0.32) * coneSpread * depthFade;

    // 3. Subtle light scattering (Tyndall bloom near surface entry)
    float scatterHalo = exp(-rayDist * 1.35) * smoothstep(0.15, 1.0, uv.y) * (0.85 + 0.15 * sin(u_time * 0.35));

    // 4. Multi-depth 3D parallax animated water caustics
    vec2 upperCausticUv = aspectUv * 4.4 + ptrOffset * 1.45 + vec2(u_time * 0.025, -u_time * 0.018);
    vec2 deepCausticUv = aspectUv * 6.8 + ptrOffset * 0.45 + vec2(-u_time * 0.018, u_time * 0.022);

    float cUpper = causticLayer(upperCausticUv, u_time * 0.72);
    float cDeep = causticLayer(deepCausticUv, u_time * 0.54);

    // Caustics are stronger where sunlight penetrates and gently soften in deep shadow
    float causticMask = mix(0.35, 1.0, smoothstep(0.05, 0.95, uv.y)) * (0.55 + 0.45 * coneSpread);
    float caustics = (cUpper * 0.58 + cDeep * 0.42) * causticMask;

    // 5. Suspended underwater light motes with parallax
    float motesNear = lightMotes(aspectUv + ptrOffset * 1.6, 12.0, u_time, vec2(u_time * 0.03, u_time * 0.05));
    float motesFar = lightMotes(aspectUv + ptrOffset * 0.55, 20.0, u_time * 0.8, vec2(-u_time * 0.02, u_time * 0.03));
    float motes = (motesNear * 0.65 + motesFar * 0.35) * (0.35 + 0.65 * coneSpread) * smoothstep(0.05, 0.9, uv.y);

    // Combine light contributions (kept subtle & realistic to preserve original palette)
    vec3 rayTint = mix(vec3(0.56, 0.92, 0.82), vec3(0.84, 0.98, 0.90), smoothstep(0.45, 1.0, uv.y));
    vec3 causticTint = vec3(0.62, 0.95, 0.86);
    vec3 scatterTint = vec3(0.45, 0.88, 0.78);

    vec3 lightRgb =
      rayTint * (godRays * 0.17) +
      scatterTint * (scatterHalo * 0.10) +
      causticTint * (caustics * 0.095) +
      rayTint * (motes * 0.075);

    float lightEnergy = godRays * 0.17 + scatterHalo * 0.10 + caustics * 0.095 + motes * 0.075;

    // Premultiplied alpha output: darkens smoothly in deep zones while adding sunlit rays & caustics
    vec3 outRgb = depthColor * depthAlpha + lightRgb;
    float outAlpha = clamp(depthAlpha + lightEnergy * 0.45, 0.0, 0.55);

    gl_FragColor = vec4(outRgb, outAlpha);
  }
`;

export function PondDepthLayer({
  pointerNormRef,
  startTimeRef,
}: PondDepthLayerProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext("webgl", {
      alpha: true,
      antialias: false,
      premultipliedAlpha: true,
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
    if (!program) {
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      return;
    }
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      return;
    }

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

    gl.clearColor(0, 0, 0, 0);

    const resize = () => {
      const parent = canvas.parentElement;
      const w = Math.max(1, Math.floor(parent?.clientWidth || window.innerWidth));
      const h = Math.max(1, Math.floor(parent?.clientHeight || window.innerHeight));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
      }
    };

    resize();
    window.addEventListener("resize", resize);

    const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let rafId = 0;
    const localStartTime = performance.now();
    const smoothPtr = { x: 0.5, y: 0.5 };

    const render = (now: number) => {
      if (!document.hidden) {
        const baseTime = startTimeRef?.current || localStartTime;
        const t = reducedMotionQuery.matches ? 0 : (now - baseTime) * 0.001;

        const targetX = pointerNormRef.current.x;
        const targetY = pointerNormRef.current.y;
        smoothPtr.x += (targetX - smoothPtr.x) * 0.06;
        smoothPtr.y += (targetY - smoothPtr.y) * 0.06;

        gl.clear(gl.COLOR_BUFFER_BIT);
        gl.uniform1f(timeLoc, t);
        gl.uniform2f(resLoc, canvas.width, canvas.height);
        gl.uniform2f(ptrLoc, smoothPtr.x, smoothPtr.y);
        gl.drawArrays(gl.TRIANGLES, 0, 6);
      }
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
  }, [pointerNormRef, startTimeRef]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[1] h-full w-full"
    />
  );
}

export default PondDepthLayer;
