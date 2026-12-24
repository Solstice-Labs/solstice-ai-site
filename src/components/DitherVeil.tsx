import { useEffect, useRef } from "react";
import type { CSSProperties } from "react";

const INK = "#F5F4F0";
const BAYER = [
  [0, 32, 8, 40, 2, 34, 10, 42],
  [48, 16, 56, 24, 50, 18, 58, 26],
  [12, 44, 4, 36, 14, 46, 6, 38],
  [60, 28, 52, 20, 62, 30, 54, 22],
  [3, 35, 11, 43, 1, 33, 9, 41],
  [51, 19, 59, 27, 49, 17, 57, 25],
  [15, 47, 7, 39, 13, 45, 5, 37],
  [63, 31, 55, 23, 61, 29, 53, 21],
];

export type DitherVeilProps = {
  imageSrc?: string;
  src?: string;
  alt?: string;
  cell?: number;
  revealRadius?: number;
  linger?: number;
  className?: string;
  style?: CSSProperties;
};

type Sample = {
  r: number;
  g: number;
  b: number;
  lum: number;
  alpha: number;
};

function clamp(n: number, min = 0, max = 1) {
  return Math.min(max, Math.max(min, n));
}

function keyBlack(r: number, g: number, b: number) {
  const lum = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const sat = max === 0 ? 0 : (max - min) / max;
  if (lum < 0.035 && sat < 0.28) return 0;
  if (lum < 0.12) return clamp((lum - 0.035) / 0.085);
  return 1;
}

export function DitherVeil({
  imageSrc,
  src,
  alt = "",
  cell = 4,
  revealRadius = 92,
  linger = 0.92,
  className = "",
  style,
}: DitherVeilProps) {
  const source = imageSrc ?? src;
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!source) return;
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const image = new Image();
    image.decoding = "async";
    image.crossOrigin = "anonymous";

    let raf = 0;
    let disposed = false;
    let width = 0;
    let height = 0;
    let cols = 0;
    let rows = 0;
    let samples: Sample[] = [];
    let reveal = new Float32Array(0);
    const pointer = { x: -9999, y: -9999, inside: false };
    let last = performance.now();

    const fit = () => {
      const rect = wrap.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cols = Math.ceil(width / cell);
      rows = Math.ceil(height / cell);
      reveal = new Float32Array(cols * rows);
      sampleImage();
    };

    const sampleImage = () => {
      if (!image.naturalWidth) return;
      const off = document.createElement("canvas");
      off.width = width;
      off.height = height;
      const octx = off.getContext("2d", { willReadFrequently: true });
      if (!octx) return;
      octx.clearRect(0, 0, width, height);
      const scale = Math.min(width / image.naturalWidth, height / image.naturalHeight);
      const dw = image.naturalWidth * scale;
      const dh = image.naturalHeight * scale;
      const dx = (width - dw) / 2;
      const dy = (height - dh) / 2;
      octx.drawImage(image, dx, dy, dw, dh);
      const pixels = octx.getImageData(0, 0, width, height).data;
      samples = new Array(cols * rows);
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const px = Math.min(width - 1, Math.floor(x * cell + cell / 2));
          const py = Math.min(height - 1, Math.floor(y * cell + cell / 2));
          const i = (py * width + px) * 4;
          const r = pixels[i];
          const g = pixels[i + 1];
          const b = pixels[i + 2];
          const edgeX = Math.min(px / width, 1 - px / width);
          const edgeY = Math.min(py / height, 1 - py / height);
          const vignette = clamp(Math.min(edgeX, edgeY) / 0.08);
          const alpha = keyBlack(r, g, b) * vignette;
          samples[y * cols + x] = {
            r,
            g,
            b,
            lum: (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255,
            alpha,
          };
        }
      }
    };

    const draw = (now: number) => {
      if (disposed) return;
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      ctx.clearRect(0, 0, width, height);

      const idleX = width * (0.5 + 0.28 * Math.sin(now / 2400));
      const idleY = height * (0.46 + 0.18 * Math.cos(now / 3100));
      const idlePulse = reduced ? 0 : 0.22 + 0.16 * (0.5 + 0.5 * Math.sin(now / 1700));

      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const i = y * cols + x;
          const sample = samples[i];
          if (!sample || sample.alpha < 0.04) {
            reveal[i] *= linger;
            continue;
          }
          const cx = x * cell + cell / 2;
          const cy = y * cell + cell / 2;
          let target = 0;
          if (pointer.inside) {
            const d = Math.hypot(cx - pointer.x, cy - pointer.y);
            target = clamp(1 - d / revealRadius);
            target = target * target * (3 - 2 * target);
          } else if (!reduced) {
            const d = Math.hypot(cx - idleX, cy - idleY);
            target = clamp(1 - d / (revealRadius * 1.35)) * idlePulse;
          }
          reveal[i] = Math.max(target, reveal[i] * Math.pow(linger, dt * 60));

          const burn = reveal[i];
          if (burn > 0.08) {
            ctx.globalAlpha = sample.alpha * Math.min(1, burn * 1.15);
            ctx.fillStyle = `rgb(${sample.r} ${sample.g} ${sample.b})`;
            ctx.fillRect(x * cell, y * cell, cell + 0.4, cell + 0.4);
          }
          if (burn < 0.92) {
            const threshold = (BAYER[y & 7][x & 7] + 0.5) / 64;
            if (sample.lum > threshold * 0.92) {
              ctx.globalAlpha = sample.alpha * (1 - burn) * 0.94;
              ctx.fillStyle = INK;
              const dot = Math.max(1.15, cell * 0.42);
              ctx.fillRect(cx - dot / 2, cy - dot / 2, dot, dot);
            }
          }
        }
      }
      ctx.globalAlpha = 1;

      if (!reduced) raf = requestAnimationFrame(draw);
    };

    const onPointer = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = event.clientX - rect.left;
      pointer.y = event.clientY - rect.top;
      pointer.inside = true;
    };
    const onLeave = () => {
      pointer.inside = false;
    };

    const resize = new ResizeObserver(() => {
      fit();
      if (reduced) draw(performance.now());
    });

    image.onload = () => {
      if (disposed) return;
      fit();
      resize.observe(wrap);
      canvas.addEventListener("pointermove", onPointer);
      canvas.addEventListener("pointerdown", onPointer);
      canvas.addEventListener("pointerleave", onLeave);
      last = performance.now();
      draw(performance.now());
    };
    image.onerror = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    };
    image.src = source;

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      resize.disconnect();
      canvas.removeEventListener("pointermove", onPointer);
      canvas.removeEventListener("pointerdown", onPointer);
      canvas.removeEventListener("pointerleave", onLeave);
    };
  }, [source, cell, revealRadius, linger]);

  if (!source) return null;

  return (
    <div ref={wrapRef} className={`dither-veil ${className}`} style={style}>
      <canvas ref={canvasRef} role="img" aria-label={alt} />
    </div>
  );
}
