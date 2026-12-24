import { useEffect, useRef } from "react";
import type { CSSProperties } from "react";

const INK = "#F5F5F7";
const MID = "#A1A2A8";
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
  spark?: boolean;
  className?: string;
  style?: CSSProperties;
};

function clamp(n: number, min = 0, max = 1) {
  return Math.min(max, Math.max(min, n));
}

function smoothstep(edge0: number, edge1: number, x: number) {
  const t = clamp((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

export function DitherVeil({
  imageSrc,
  src,
  alt = "",
  cell = 3,
  revealRadius = 118,
  linger = 0.9,
  spark = true,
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
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    const image = new Image();
    image.decoding = "async";

    let raf = 0;
    let disposed = false;
    let width = 0;
    let height = 0;
    let cols = 0;
    let rows = 0;
    let lum = new Float32Array(0);
    let feather = new Float32Array(0);
    let reveal = new Float32Array(0);
    let colorCanvas = document.createElement("canvas");
    const pointer = { x: -9999, y: -9999, inside: false };
    let last = performance.now();
    let born = 0;
    let frame = { dx: 0, dy: 0, dw: 0, dh: 0 };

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
      paintSource();
    };

    const paintSource = () => {
      if (!image.naturalWidth) return;
      colorCanvas = document.createElement("canvas");
      colorCanvas.width = width;
      colorCanvas.height = height;
      const octx = colorCanvas.getContext("2d", { willReadFrequently: true });
      if (!octx) return;
      octx.clearRect(0, 0, width, height);
      const scale = Math.min(width / image.naturalWidth, height / image.naturalHeight);
      const dw = image.naturalWidth * scale;
      const dh = image.naturalHeight * scale;
      const dx = (width - dw) / 2;
      const dy = (height - dh) / 2;
      frame = { dx, dy, dw, dh };
      octx.drawImage(image, dx, dy, dw, dh);
      octx.globalCompositeOperation = "destination-in";
      const featherGrad = octx.createRadialGradient(
        dx + dw * 0.5,
        dy + dh * 0.48,
        Math.min(dw, dh) * 0.28,
        dx + dw * 0.5,
        dy + dh * 0.5,
        Math.max(dw, dh) * 0.62,
      );
      featherGrad.addColorStop(0, "rgba(0,0,0,1)");
      featherGrad.addColorStop(0.72, "rgba(0,0,0,0.92)");
      featherGrad.addColorStop(1, "rgba(0,0,0,0)");
      octx.fillStyle = featherGrad;
      octx.fillRect(0, 0, width, height);
      octx.globalCompositeOperation = "source-over";

      const pixels = octx.getImageData(0, 0, width, height).data;
      lum = new Float32Array(cols * rows);
      feather = new Float32Array(cols * rows);
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const px = Math.min(width - 1, Math.floor(x * cell + cell / 2));
          const py = Math.min(height - 1, Math.floor(y * cell + cell / 2));
          const i = (py * width + px) * 4;
          const a = pixels[i + 3] / 255;
          lum[y * cols + x] = ((0.2126 * pixels[i] + 0.7152 * pixels[i + 1] + 0.0722 * pixels[i + 2]) / 255) * a;
          feather[y * cols + x] = a;
        }
      }
    };

    const drawSpark = (now: number, strength: number) => {
      if (!spark || strength < 0.04) return;
      const x1 = frame.dx + frame.dw * 0.455;
      const y1 = frame.dy + frame.dh * 0.4;
      const x2 = frame.dx + frame.dw * 0.545;
      const y2 = frame.dy + frame.dh * 0.355;
      const pulse = 0.55 + 0.45 * Math.sin(now / 420);
      ctx.save();
      ctx.globalAlpha = strength * pulse;
      ctx.strokeStyle = "#F5F5F7";
      ctx.lineWidth = 1.15;
      ctx.shadowColor = "rgba(245, 245, 247, 0.85)";
      ctx.shadowBlur = 10;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.quadraticCurveTo((x1 + x2) / 2, (y1 + y2) / 2 - 7, x2, y2);
      ctx.stroke();
      ctx.fillStyle = "#F5F5F7";
      ctx.beginPath();
      ctx.arc((x1 + x2) / 2, (y1 + y2) / 2 - 3, 1.6, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    };

    const draw = (now: number) => {
      if (disposed) return;
      if (!born) born = now;
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      ctx.clearRect(0, 0, width, height);

      const age = now - born;
      const intro = reduced ? 0 : clamp(1 - age / 2200);
      const sweepX = frame.dx + frame.dw * (0.18 + 0.64 * clamp(age / 1800));
      const gapX = frame.dx + frame.dw * 0.5;
      const gapY = frame.dy + frame.dh * 0.39;
      const auto = !reduced && (coarse || (!pointer.inside && age > 2400));
      const autoX = gapX + Math.sin(now / 2100) * frame.dw * 0.16;
      const autoY = gapY + Math.cos(now / 2600) * frame.dh * 0.08;
      const autoPulse = coarse
        ? 0.34 + 0.2 * (0.5 + 0.5 * Math.sin(now / 1500))
        : 0.12 + 0.08 * (0.5 + 0.5 * Math.sin(now / 1500));

      let nearGap = 0;
      if (pointer.inside) {
        nearGap = clamp(1 - Math.hypot(pointer.x - gapX, pointer.y - gapY) / (revealRadius * 1.35));
      } else if (auto) {
        nearGap = 0.35 + 0.25 * Math.sin(now / 900);
      }

      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const i = y * cols + x;
          const alpha = feather[i] ?? 0;
          if (alpha < 0.03) {
            reveal[i] *= linger;
            continue;
          }
          const cx = x * cell + cell / 2;
          const cy = y * cell + cell / 2;
          let target = 0;
          if (pointer.inside) {
            const d = Math.hypot(cx - pointer.x, cy - pointer.y);
            target = smoothstep(revealRadius, revealRadius * 0.18, d);
          } else if (auto) {
            const d = Math.hypot(cx - autoX, cy - autoY);
            target = smoothstep(revealRadius * 1.15, revealRadius * 0.2, d) * autoPulse;
          }
          if (intro > 0) {
            const band = 1 - Math.abs(cx - sweepX) / (revealRadius * 1.4);
            target = Math.max(target, clamp(band) * intro);
          }
          reveal[i] = Math.max(target, reveal[i] * Math.pow(linger, dt * 60));
        }
      }

      ctx.save();
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const i = y * cols + x;
          const alpha = feather[i] ?? 0;
          if (alpha < 0.03) continue;
          const burn = reveal[i];
          if (burn >= 0.9) continue;
          const threshold = (BAYER[y & 7][x & 7] + 0.5) / 64;
          const value = lum[i];
          if (value < threshold * 0.78) continue;
          const cx = x * cell + cell / 2;
          const cy = y * cell + cell / 2;
          ctx.globalAlpha = alpha * (1 - burn) * 0.96;
          ctx.fillStyle = value > 0.62 ? INK : MID;
          const dot = Math.max(1.05, cell * (0.28 + value * 0.28));
          ctx.fillRect(cx - dot / 2, cy - dot / 2, dot, dot);
        }
      }
      ctx.restore();

      ctx.save();
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const burn = reveal[y * cols + x];
          if (burn < 0.06) continue;
          ctx.globalAlpha = burn;
          ctx.drawImage(
            colorCanvas,
            x * cell,
            y * cell,
            cell + 0.5,
            cell + 0.5,
            x * cell,
            y * cell,
            cell + 0.5,
            cell + 0.5,
          );
        }
      }
      ctx.restore();

      drawSpark(now, nearGap);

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
      born = 0;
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
  }, [source, cell, revealRadius, linger, spark]);

  if (!source) return null;

  return (
    <div ref={wrapRef} className={`dither-veil ${className}`} style={style}>
      <canvas ref={canvasRef} role="img" aria-label={alt} />
    </div>
  );
}
