"use client";

import React, { useEffect, useRef } from "react";
import { Renderer, Program, Mesh, Triangle } from "ogl";
import { lerp, mapRangeClamped } from "@/lib/math";

interface ChaosShaderCanvasProps {
  className?: string;
  intensity?: number;
  variant?: "hero" | "dark";
}

const VERTEX_SHADER = `
  attribute vec2 uv;
  attribute vec2 position;
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position, 0.0, 1.0);
  }
`;

/**
 * Topic 9: Custom GLSL Fragment Shader (OGL / WebGL)
 * Produces an acid Y2K liquid warp + chromatic scanline distortion
 * reacting to uMouse (lerped), uScroll (mapRange), and uTime.
 */
const FRAGMENT_SHADER = `
  precision highp float;

  uniform float uTime;
  uniform vec2 uResolution;
  uniform vec2 uMouse;
  uniform float uScroll;
  uniform float uVariant;

  varying vec2 vUv;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  void main() {
    vec2 uv = vUv;
    float aspect = uResolution.x / max(uResolution.y, 1.0);
    vec2 centered = (uv - 0.5) * vec2(aspect, 1.0);
    vec2 mouseCentered = (uMouse - 0.5) * vec2(aspect, 1.0);

    float dist = length(centered - mouseCentered);
    float ripple = sin(dist * 14.0 - uTime * 3.2) * exp(-dist * 2.6);

    vec2 warped = uv + vec2(
      sin(uv.y * 9.0 + uTime * 1.4 + uScroll * 5.0) * 0.025,
      cos(uv.x * 8.0 - uTime * 1.1 + uScroll * 4.0) * 0.025
    ) + normalize(centered - mouseCentered + 0.0001) * ripple * 0.035;

    float n1 = noise(warped * 4.5 + vec2(uTime * 0.25, -uTime * 0.2));
    float n2 = noise(warped * 9.0 - vec2(uTime * 0.35, uScroll * 3.0));
    float band = sin((warped.x + warped.y + n1 * 0.65) * 10.0 + uTime * 1.3);

    // Gen-Z Chaos Maximalism palette
    vec3 magenta = vec3(1.0, 0.0, 1.0);
    vec3 lime    = vec3(0.0, 1.0, 0.0);
    vec3 yellow  = vec3(1.0, 1.0, 0.0);
    vec3 blue    = vec3(0.0, 0.0, 1.0);
    vec3 coral   = vec3(1.0, 0.34, 0.2);

    vec3 col = mix(magenta, lime, smoothstep(-0.6, 0.6, band));
    col = mix(col, yellow, smoothstep(0.45, 0.85, n2));
    col = mix(col, blue, smoothstep(0.65, 0.95, n1) * 0.7);
    col = mix(col, coral, clamp(ripple * 2.5, 0.0, 1.0) * 0.65);

    // Scanline + pixel grit
    float scanline = 0.92 + 0.08 * sin(gl_FragCoord.y * 1.5);
    float grain = (hash(gl_FragCoord.xy + fract(uTime) * 100.0) - 0.5) * 0.06;

    if (uVariant > 0.5) {
      // Dark variant for black chaos blocks
      col = mix(vec3(0.03), col, 0.55) * scanline + grain;
      gl_FragColor = vec4(col, 0.9);
    } else {
      // Light/bright backdrop variant with punchy neon blobs
      col = mix(vec3(1.0, 0.99, 0.96), col, 0.28 + 0.15 * smoothstep(0.3, 0.9, n1));
      col = col * scanline + grain * 0.5;
      gl_FragColor = vec4(col, 1.0);
    }
  }
`;

export default function ChaosShaderCanvas({
  className = "",
  intensity = 1,
  variant = "hero",
}: ChaosShaderCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let renderer: Renderer | null = null;
    let rafId = 0;

    try {
      renderer = new Renderer({
        alpha: true,
        dpr: Math.min(window.devicePixelRatio || 1, 1.5),
      });
    } catch {
      return;
    }

    const gl = renderer.gl;
    gl.canvas.style.width = "100%";
    gl.canvas.style.height = "100%";
    gl.canvas.style.display = "block";
    container.appendChild(gl.canvas);

    const geometry = new Triangle(gl);
    const program = new Program(gl, {
      vertex: VERTEX_SHADER,
      fragment: FRAGMENT_SHADER,
      uniforms: {
        uTime: { value: 0 },
        uResolution: { value: [container.clientWidth || 1, container.clientHeight || 1] },
        uMouse: { value: [0.5, 0.5] },
        uScroll: { value: 0 },
        uVariant: { value: variant === "dark" ? 1 : 0 },
      },
      transparent: true,
    });

    const mesh = new Mesh(gl, { geometry, program });

    const mouseTarget = { x: 0.5, y: 0.5 };
    const mouseCurrent = { x: 0.5, y: 0.5 };

    const handleResize = () => {
      if (!renderer || !container) return;
      const w = container.clientWidth || 1;
      const h = container.clientHeight || 1;
      renderer.setSize(w, h);
      program.uniforms.uResolution.value = [w, h];
    };

    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      mouseTarget.x = mapRangeClamped(e.clientX - rect.left, 0, rect.width, 0, 1);
      mouseTarget.y = 1 - mapRangeClamped(e.clientY - rect.top, 0, rect.height, 0, 1);
    };

    const handleScroll = () => {
      const maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
      program.uniforms.uScroll.value = mapRangeClamped(window.scrollY, 0, maxScroll, 0, 1) * intensity;
    };

    handleResize();
    handleScroll();

    window.addEventListener("resize", handleResize);
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("scroll", handleScroll, { passive: true });

    const startTime = performance.now();

    const renderFrame = (now: number) => {
      if (!renderer) return;
      mouseCurrent.x = lerp(mouseCurrent.x, mouseTarget.x, 0.08);
      mouseCurrent.y = lerp(mouseCurrent.y, mouseTarget.y, 0.08);

      program.uniforms.uTime.value = prefersReduced ? 0 : (now - startTime) * 0.001;
      program.uniforms.uMouse.value = [mouseCurrent.x, mouseCurrent.y];

      renderer.render({ scene: mesh });
      if (!prefersReduced) {
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    rafId = requestAnimationFrame(renderFrame);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("scroll", handleScroll);
      if (gl.canvas.parentNode === container) {
        container.removeChild(gl.canvas);
      }
    };
  }, [intensity, variant]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`pointer-events-none ${className}`}
    />
  );
}
