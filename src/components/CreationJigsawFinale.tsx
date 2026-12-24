import { useEffect, useRef, useState } from "react";

const SRC = `${import.meta.env.BASE_URL}images/creation-of-adam-full.jpg`;
const COLS = 6;
const ROWS = 3;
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

const LEFT_HAND = { x: 0.22, y: 0.33, w: 0.164, h: 0.26 };
const RIGHT_HAND = { x: 0.384, y: 0.33, w: 0.196, h: 0.26 };

function clamp(n: number, min = 0, max = 1) {
  return Math.min(max, Math.max(min, n));
}

function ease(t: number) {
  return 1 - Math.pow(1 - clamp(t), 3);
}

function overlapsHand(col: number, row: number) {
  const x0 = col / COLS;
  const x1 = (col + 1) / COLS;
  const y0 = row / ROWS;
  const y1 = (row + 1) / ROWS;
  const hit = (hand: typeof LEFT_HAND) =>
    x0 < hand.x + hand.w && x1 > hand.x && y0 < hand.y + hand.h && y1 > hand.y;
  return hit(LEFT_HAND) || hit(RIGHT_HAND);
}

function jigsawPath(col: number, row: number, w: number, h: number) {
  const tab = Math.min(w, h) * 0.16;
  const path = new Path2D();
  const topOut = row > 0 && (col + row) % 2 === 0;
  const topIn = row > 0 && (col + row) % 2 === 1;
  const rightOut = col < COLS - 1 && (col + row) % 2 === 1;
  const rightIn = col < COLS - 1 && (col + row) % 2 === 0;
  const bottomOut = row < ROWS - 1 && (col + row + 1) % 2 === 0;
  const bottomIn = row < ROWS - 1 && (col + row + 1) % 2 === 1;
  const leftOut = col > 0 && (col + row + 1) % 2 === 1;
  const leftIn = col > 0 && (col + row + 1) % 2 === 0;

  path.moveTo(0, 0);
  if (topOut || topIn) {
    const dir = topOut ? -1 : 1;
    path.lineTo(w * 0.38, 0);
    path.bezierCurveTo(w * 0.38, dir * tab, w * 0.62, dir * tab, w * 0.62, 0);
  }
  path.lineTo(w, 0);
  if (rightOut || rightIn) {
    const dir = rightOut ? 1 : -1;
    path.lineTo(w, h * 0.38);
    path.bezierCurveTo(w + dir * tab, h * 0.38, w + dir * tab, h * 0.62, w, h * 0.62);
  }
  path.lineTo(w, h);
  if (bottomOut || bottomIn) {
    const dir = bottomOut ? 1 : -1;
    path.lineTo(w * 0.62, h);
    path.bezierCurveTo(w * 0.62, h + dir * tab, w * 0.38, h + dir * tab, w * 0.38, h);
  }
  path.lineTo(0, h);
  if (leftOut || leftIn) {
    const dir = leftOut ? -1 : 1;
    path.lineTo(0, h * 0.62);
    path.bezierCurveTo(dir * tab, h * 0.62, dir * tab, h * 0.38, 0, h * 0.38);
  }
  path.closePath();
  return path;
}

function bakeDither(image: HTMLImageElement) {
  const canvas = document.createElement("canvas");
  canvas.width = image.naturalWidth;
  canvas.height = image.naturalHeight;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) return canvas;
  ctx.drawImage(image, 0, 0);
  const data = ctx.getImageData(0, 0, canvas.width, canvas.height);
  const cell = 3;
  ctx.fillStyle = "#0C0C0E";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  for (let y = 0; y < canvas.height; y += cell) {
    for (let x = 0; x < canvas.width; x += cell) {
      const i = (y * canvas.width + x) * 4;
      const lum = (0.2126 * data.data[i] + 0.7152 * data.data[i + 1] + 0.0722 * data.data[i + 2]) / 255;
      const threshold = (BAYER[(y / cell) & 7][(x / cell) & 7] + 0.5) / 64;
      if (lum > threshold * 0.86) {
        ctx.fillStyle = lum > 0.62 ? "#F5F5F7" : "#A1A2A8";
        ctx.fillRect(x, y, cell - 0.6, cell - 0.6);
      }
    }
  }
  return canvas;
}

export function CreationJigsawFinale() {
  const outerRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const outer = outerRef.current;
    const canvas = canvasRef.current;
    if (!outer || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const image = new Image();
    image.decoding = "async";

    let color: HTMLCanvasElement | null = null;
    let dither: HTMLCanvasElement | null = null;
    let raf = 0;
    let disposed = false;
    const pointer = { x: -9999, y: -9999, inside: false };
    const reveal = { current: 0 };

    const progressNow = () => {
      if (reduced) return 1;
      const rect = outer.getBoundingClientRect();
      const span = Math.max(1, outer.offsetHeight - window.innerHeight);
      return clamp(-rect.top / span);
    };

    const draw = () => {
      if (disposed || !color || !dither) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      if (canvas.width !== Math.floor(width * dpr) || canvas.height !== Math.floor(height * dpr)) {
        canvas.width = Math.floor(width * dpr);
        canvas.height = Math.floor(height * dpr);
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = "#0C0C0E";
      ctx.fillRect(0, 0, width, height);

      const progress = progressNow();
      const frameW = Math.min(width * 0.92, 1180);
      const frameH = frameW * (image.naturalHeight / image.naturalWidth);
      const frameX = (width - frameW) / 2;
      const frameY = (height - frameH) / 2 - 18;
      const tileW = frameW / COLS;
      const tileH = frameH / ROWS;

      const drawPiece = (
        source: HTMLCanvasElement,
        sx: number,
        sy: number,
        sw: number,
        sh: number,
        dx: number,
        dy: number,
        dw: number,
        dh: number,
        rot: number,
        alpha: number,
        clip?: Path2D,
      ) => {
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.translate(dx + dw / 2, dy + dh / 2);
        ctx.rotate(rot);
        ctx.translate(-dw / 2, -dh / 2);
        if (clip) {
          ctx.clip(clip);
        }
        ctx.drawImage(source, sx, sy, sw, sh, 0, 0, dw, dh);
        ctx.restore();
      };

      const handT = ease(progress / 0.35);
      const leftShift = (1 - handT) * -width * 0.55;
      const rightShift = (1 - handT) * width * 0.55;
      const showHands = progress < 0.8 || reduced;

      if (showHands && progress < 0.36) {
        const lx = frameX + LEFT_HAND.x * frameW + leftShift;
        const ly = frameY + LEFT_HAND.y * frameH;
        const rx = frameX + RIGHT_HAND.x * frameW + rightShift;
        const ry = frameY + RIGHT_HAND.y * frameH;
        drawPiece(
          dither,
          LEFT_HAND.x * image.naturalWidth,
          LEFT_HAND.y * image.naturalHeight,
          LEFT_HAND.w * image.naturalWidth,
          LEFT_HAND.h * image.naturalHeight,
          lx,
          ly,
          LEFT_HAND.w * frameW,
          LEFT_HAND.h * frameH,
          0,
          1,
        );
        drawPiece(
          dither,
          RIGHT_HAND.x * image.naturalWidth,
          RIGHT_HAND.y * image.naturalHeight,
          RIGHT_HAND.w * image.naturalWidth,
          RIGHT_HAND.h * image.naturalHeight,
          rx,
          ry,
          RIGHT_HAND.w * frameW,
          RIGHT_HAND.h * frameH,
          0,
          1,
        );
        if (handT > 0.72) {
          const gapX = frameX + 0.384 * frameW;
          const gapY = frameY + 0.47 * frameH;
          const pulse = 0.45 + 0.55 * Math.sin(performance.now() / 280);
          ctx.save();
          ctx.globalAlpha = pulse * (handT - 0.72) / 0.28;
          ctx.strokeStyle = "#F5F5F7";
          ctx.shadowColor = "rgba(245,245,247,0.8)";
          ctx.shadowBlur = 12;
          ctx.beginPath();
          ctx.moveTo(gapX - 16, gapY + 4);
          ctx.quadraticCurveTo(gapX, gapY - 8, gapX + 18, gapY - 2);
          ctx.stroke();
          ctx.restore();
        }
      }

      if (progress >= 0.35 || reduced) {
        for (let row = 0; row < ROWS; row++) {
          for (let col = 0; col < COLS; col++) {
            const locked = overlapsHand(col, row);
            const local = reduced
              ? 1
              : locked
                ? ease((progress - 0.32) / 0.08)
                : ease((progress - 0.35 - ((col + row) % 5) * 0.06) / 0.28);
            if (local <= 0) continue;
            const scatterX = locked ? 0 : ((col % 2 === 0 ? -1 : 1) * 90 * (1 - local));
            const scatterY = locked ? 0 : ((row % 2 === 0 ? -1 : 1) * 70 * (1 - local));
            const rot = locked ? 0 : ((col + row) % 2 === 0 ? -8 : 8) * (Math.PI / 180) * (1 - local);
            const path = jigsawPath(col, row, tileW, tileH);
            drawPiece(
              dither,
              (col / COLS) * image.naturalWidth,
              (row / ROWS) * image.naturalHeight,
              image.naturalWidth / COLS,
              image.naturalHeight / ROWS,
              frameX + col * tileW + scatterX,
              frameY + row * tileH + scatterY,
              tileW,
              tileH,
              rot,
              local,
              path,
            );
          }
        }
      }

      const assembled = progress >= 0.78 || reduced;
      if (assembled) {
        reveal.current += ((pointer.inside ? 1 : 0) - reveal.current) * 0.18;
        ctx.save();
        ctx.beginPath();
        ctx.rect(frameX, frameY, frameW, frameH);
        ctx.clip();
        ctx.globalAlpha = 1;
        ctx.drawImage(dither, frameX, frameY, frameW, frameH);
        if (pointer.inside || reveal.current > 0.02) {
          ctx.save();
          ctx.beginPath();
          ctx.arc(pointer.x, pointer.y, 128, 0, Math.PI * 2);
          ctx.clip();
          ctx.drawImage(color, frameX, frameY, frameW, frameH);
          ctx.restore();
        }
        const fade = ctx.createRadialGradient(
          frameX + frameW / 2,
          frameY + frameH / 2,
          Math.min(frameW, frameH) * 0.34,
          frameX + frameW / 2,
          frameY + frameH / 2,
          Math.max(frameW, frameH) * 0.62,
        );
        fade.addColorStop(0, "rgba(12,12,14,0)");
        fade.addColorStop(1, "rgba(12,12,14,0.92)");
        ctx.fillStyle = fade;
        ctx.fillRect(frameX, frameY, frameW, frameH);
        ctx.restore();
      }

      raf = requestAnimationFrame(draw);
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

    image.onload = () => {
      if (disposed) return;
      color = document.createElement("canvas");
      color.width = image.naturalWidth;
      color.height = image.naturalHeight;
      color.getContext("2d")?.drawImage(image, 0, 0);
      dither = bakeDither(image);
      setReady(true);
      canvas.addEventListener("pointermove", onPointer);
      canvas.addEventListener("pointerdown", onPointer);
      canvas.addEventListener("pointerleave", onLeave);
      draw();
    };
    image.src = SRC;

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      canvas.removeEventListener("pointermove", onPointer);
      canvas.removeEventListener("pointerdown", onPointer);
      canvas.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <section ref={outerRef} className="jigsaw-finale" aria-label="The Creation of Adam">
      <div className="jigsaw-sticky">
        <canvas ref={canvasRef} className="jigsaw-canvas" />
        <p className="jigsaw-caption">Ad Astra, Always.</p>
        {!ready ? <span className="sr-only">Loading the fresco</span> : null}
      </div>
    </section>
  );
}
