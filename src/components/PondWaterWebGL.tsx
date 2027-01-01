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
  uniform vec2 u_texSize;
  uniform vec2 u_pointer;
  uniform vec4 u_ripples[12];
  uniform sampler2D u_bgTex;
  uniform float u_hasTex;

  vec2 coverUv(vec2 uv, vec2 res, vec2 tex) {
    float resAspect = res.x / max(res.y, 1.0);
    float texAspect = tex.x / max(tex.y, 1.0);
    vec2 scale = vec2(1.0);
    if (resAspect > texAspect) {
      scale.y = texAspect / resAspect;
    } else {
      scale.x = resAspect / texAspect;
    }
    return (uv - 0.5) * scale + 0.5;
  }

  // Cellular Voronoi ridge caustics: realistic sunlit water-wave web
  vec2 hash22(vec2 p) {
    vec3 p3 = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973));
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.xx + p3.yz) * p3.zy);
  }

  float causticPattern(vec2 p, float t) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    float d1 = 8.0;
    float d2 = 8.0;
    for (int y = -1; y <= 1; y++) {
      for (int x = -1; x <= 1; x++) {
        vec2 neighbor = vec2(float(x), float(y));
        vec2 rnd = hash22(i + neighbor);
        vec2 point = 0.5 + 0.42 * sin(t * 0.65 + 6.2831 * rnd);
        vec2 diff = neighbor + point - f;
        float dist = dot(diff, diff);
        if (dist < d1) {
          d2 = d1;
          d1 = dist;
        } else if (dist < d2) {
          d2 = dist;
        }
      }
    }
    float edge = sqrt(d2) - sqrt(d1);
    return pow(clamp(1.0 - edge * 2.4, 0.0, 1.0), 3.2);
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
          float band = exp(-pow((dist - radius) * 28.0, 2.0));
          float decay = (1.0 - age / 2.8) * r.w;
          float wave = sin((dist - radius) * 48.0) * band * decay;
          vec2 dir = dist > 0.0001 ? delta / dist : vec2(0.0);
          rippleOffset += dir * wave * 0.009;
          rippleHighlight += max(0.0, wave) * 0.28;
        }
      }
    }

    // Subtle 3D depth parallax following pointer gently
    vec2 parallax = (vec2(u_pointer.x, 1.0 - u_pointer.y) - 0.5) * 0.014;

    // Gentle underwater light refraction drift
    vec2 gentleDrift = vec2(
      sin(uv.y * 6.0 + u_time * 0.45) * 0.0014 + sin(uv.x * 11.0 - u_time * 0.32) * 0.0007,
      cos(uv.x * 5.0 + u_time * 0.38) * 0.0014 + cos(uv.y * 9.0 + u_time * 0.29) * 0.0007
    );

    vec2 bgUv = coverUv(vec2(uv.x, 1.0 - uv.y), u_resolution, u_texSize);
    vec2 distortedUv = clamp(bgUv + rippleOffset + gentleDrift + parallax * 0.45, 0.002, 0.998);

    vec3 water;
    if (u_hasTex < 0.5) {
      gl_FragColor = vec4(0.0);
      return;
    }
    water = texture2D(u_bgTex, distortedUv).rgb * 0.92;

    // Two-depth parallax Voronoi caustics (deep bed + upper water plane)
    vec2 refractUv = aspectUv + rippleOffset * 3.5;
    float cDeep = causticPattern(refractUv * 4.2 + parallax * 0.7 + vec2(u_time * 0.04, -u_time * 0.03), u_time * 0.78);
    float cUpper = causticPattern(refractUv * 6.8 + parallax * 1.9 + vec2(-u_time * 0.05, u_time * 0.04), u_time * 1.08);
    float caustics = cDeep * 0.52 + cUpper * 0.48;

    // Soft diagonal underwater sun shafts drifting slowly with depth
    float beamCoord = (uv.x * 0.75 + uv.y * 0.55) + parallax.x * 1.2;
    float sunShafts =
      0.5 + 0.5 * sin(beamCoord * 9.5 - u_time * 0.24) * cos(beamCoord * 5.2 + u_time * 0.17);
    float topFade = smoothstep(0.05, 0.95, uv.y);

    // Subtle sunlit highlight layered cleanly over the exact original background
    vec3 sunTint = vec3(0.76, 0.96, 0.88);
    water += sunTint * caustics * 0.075;
    water += sunTint * sunShafts * topFade * 0.032;

    // Subtle animated sunlight shimmer
    float pulse = 0.22 + 0.08 * sin(u_time * 0.62);
    float centerGlow = 1.0 - length((uv - vec2(0.48, 0.42)) * vec2(1.15, 1.25));
    centerGlow = clamp(centerGlow, 0.0, 1.0);
    water += vec3(0.18, 0.38, 0.30) * smoothstep(0.25, 1.0, centerGlow) * pulse * 0.28;

    // Subtle ripple specular highlight directly on top of the photographic water
    water += vec3(0.76, 0.96, 0.86) * rippleHighlight * 0.34;

    // Responsive cursor-proximity surface shimmer
    vec2 ptrUv = vec2(u_pointer.x * aspect, 1.0 - u_pointer.y);
    float ptrDist = length(vec2(aspectUv.x, uv.y) - ptrUv);
    float ptrGlow = exp(-ptrDist * 4.5) * 0.09;
    water += vec3(0.45, 0.84, 0.66) * ptrGlow;

    // Gentle edge vignette matching the original dark pond mood
    float vig = smoothstep(1.38, 0.34, length((uv - 0.5) * vec2(1.25, 1.15)));
    water *= mix(0.62, 1.0, vig);

    gl_FragColor = vec4(water, 1.0);
  }
`;

export function PondWaterWebGL({
  ripplesRef,
  pointerNormRef,
  startTimeRef,
}: PondWaterWebGLProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const bgImgRef = useRef<HTMLImageElement | null>(null);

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
    const texSizeLoc = gl.getUniformLocation(program, "u_texSize");
    const ptrLoc = gl.getUniformLocation(program, "u_pointer");
    const ripplesLoc = gl.getUniformLocation(program, "u_ripples");
    const bgTexLoc = gl.getUniformLocation(program, "u_bgTex");
    const hasTexLoc = gl.getUniformLocation(program, "u_hasTex");

    // Load photographic pond background as WebGL texture
    const texture = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texImage2D(
      gl.TEXTURE_2D,
      0,
      gl.RGBA,
      1,
      1,
      0,
      gl.RGBA,
      gl.UNSIGNED_BYTE,
      new Uint8Array([4, 24, 19, 255])
    );

    let hasTex = 0;
    let texW = 1920;
    let texH = 1080;

    let isDisposed = false;
    const uploadTexture = (imageEl: HTMLImageElement) => {
      if (isDisposed || !imageEl.naturalWidth) return;
      texW = imageEl.naturalWidth || 1920;
      texH = imageEl.naturalHeight || 1080;
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, imageEl);
      hasTex = 1;
    };

    const img = bgImgRef.current || new Image();
    if (!bgImgRef.current) {
      img.src = "/images/pond-water-bg.jpg";
    }
    const handleImgLoad = () => uploadTexture(img);

    if (img.complete && img.naturalWidth > 0) {
      uploadTexture(img);
    } else {
      img.addEventListener("load", handleImgLoad);
    }

    gl.clearColor(0, 0, 0, 0);

    const resize = () => {
      const parent = canvas.parentElement;
      const isMobile = window.innerWidth < 768;
      const maxDpr = isMobile ? 1.0 : 1.25;
      const dpr = Math.min(window.devicePixelRatio || 1, maxDpr);
      const w = Math.max(1, Math.floor((parent?.clientWidth || window.innerWidth) * dpr));
      const h = Math.max(1, Math.floor((parent?.clientHeight || window.innerHeight) * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
      }
    };

    resize();
    window.addEventListener("resize", resize);

    let rafId = 0;
    const localStartTime = performance.now();
    const rippleData = new Float32Array(12 * 4);

    const render = (now: number) => {
      if (!document.hidden) {
        const baseTime = startTimeRef?.current || localStartTime;
        const t = (now - baseTime) * 0.001;
        gl.clear(gl.COLOR_BUFFER_BIT);
        gl.uniform1f(timeLoc, t);
        gl.uniform2f(resLoc, canvas.width, canvas.height);
        gl.uniform2f(texSizeLoc, texW, texH);
        gl.uniform2f(ptrLoc, pointerNormRef.current.x, pointerNormRef.current.y);
        gl.uniform1f(hasTexLoc, hasTex);
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, texture);
        gl.uniform1i(bgTexLoc, 0);

        const active = ripplesRef.current;
        for (let i = 0; i < 12; i++) {
          const r = active[i];
          if (r && t - r.time >= 0 && t - r.time < 2.8) {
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
      }
      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      isDisposed = true;
      img.removeEventListener("load", handleImgLoad);
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      gl.deleteTexture(texture);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      gl.deleteBuffer(buffer);
    };
  }, [ripplesRef, pointerNormRef, startTimeRef]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden bg-[#041813]"
    >
      <img
        ref={bgImgRef}
        src="/images/pond-water-bg.jpg"
        alt=""
        fetchPriority="high"
        decoding="sync"
        className="h-full w-full object-cover opacity-90"
      />
      <canvas
        ref={canvasRef}
        className="pointer-events-none absolute inset-0 h-full w-full"
      />
    </div>
  );
}

export default PondWaterWebGL;
