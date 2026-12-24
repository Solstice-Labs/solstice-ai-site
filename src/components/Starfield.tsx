import { useEffect, useRef } from "react";

type Layer = 0 | 1 | 2;

type Star = {
  x: number;
  y: number;
  r: number;
  layer: Layer;
  color: string;
  alpha: number;
  twinkle: number;
  phase: number;
  glow: boolean;
  glint: boolean;
};

type Mote = {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  alpha: number;
};

const FAR = ["#e2e2e6", "#c5c6cc"] as const;
const MID = "#f5f5f7";

function rand(min: number, max: number) {
  return min + Math.random() * (max - min);
}

function countFor(width: number, height: number) {
  const scale = Math.min(1.28, Math.max(0.72, (width * height) / (1440 * 900)));
  return {
    far: Math.round(188 * scale),
    mid: Math.round(86 * scale),
    near: Math.round(14 * scale),
    dust: Math.round(36 * scale),
  };
}

function makeStars(width: number, height: number): Star[] {
  const counts = countFor(width, height);
  const stars: Star[] = [];
  for (let i = 0; i < counts.far; i++) {
    stars.push({
      x: Math.random() * width,
      y: Math.random() * height,
      r: rand(0.6, 1.1),
      layer: 0,
      color: FAR[i % 2],
      alpha: rand(0.28, 0.62),
      twinkle: rand(0.35, 0.9),
      phase: Math.random() * Math.PI * 2,
      glow: false,
      glint: false,
    });
  }
  for (let i = 0; i < counts.mid; i++) {
    stars.push({
      x: Math.random() * width,
      y: Math.random() * height,
      r: rand(1.0, 1.8),
      layer: 1,
      color: MID,
      alpha: rand(0.42, 0.82),
      twinkle: rand(0.25, 0.7),
      phase: Math.random() * Math.PI * 2,
      glow: i < Math.round(counts.mid * 0.15),
      glint: false,
    });
  }
  const glints = Math.min(6, Math.max(4, Math.round(counts.near * 0.35)));
  for (let i = 0; i < counts.near; i++) {
    stars.push({
      x: Math.random() * width,
      y: Math.random() * height,
      r: rand(1.6, 2.6),
      layer: 2,
      color: MID,
      alpha: rand(0.62, 0.94),
      twinkle: rand(0.18, 0.45),
      phase: Math.random() * Math.PI * 2,
      glow: true,
      glint: i < glints,
    });
  }
  return stars;
}

function makeDust(width: number, height: number): Mote[] {
  const n = countFor(width, height).dust;
  return Array.from({ length: n }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    r: rand(0.4, 1.1),
    vx: rand(-0.08, 0.08),
    vy: rand(-0.04, 0.06),
    alpha: rand(0.04, 0.12),
  }));
}

export function Starfield() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0;
    let height = 0;
    let stars: Star[] = [];
    let dust: Mote[] = [];
    let raf = 0;
    let running = true;
    let scrollY = window.scrollY;
    let pointerX = 0;
    let pointerY = 0;
    let targetX = 0;
    let targetY = 0;
    const started = performance.now();

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      stars = makeStars(width, height);
      dust = makeDust(width, height);
    };

    const drawStar = (star: Star, x: number, y: number, alpha: number) => {
      if (star.glow) {
        const bloom = ctx.createRadialGradient(x, y, 0, x, y, star.r * 5.2);
        bloom.addColorStop(0, `rgba(245, 245, 247, ${alpha * 0.28})`);
        bloom.addColorStop(1, "rgba(245, 245, 247, 0)");
        ctx.fillStyle = bloom;
        ctx.beginPath();
        ctx.arc(x, y, star.r * 5.2, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = alpha;
      ctx.fillStyle = star.color;
      ctx.beginPath();
      ctx.arc(x, y, star.r, 0, Math.PI * 2);
      ctx.fill();
      if (star.glint) {
        ctx.globalAlpha = alpha * 0.42;
        ctx.strokeStyle = "#f5f5f7";
        ctx.lineWidth = 0.6;
        const arm = star.r * 4.4;
        ctx.beginPath();
        ctx.moveTo(x - arm, y);
        ctx.lineTo(x + arm, y);
        ctx.moveTo(x, y - arm);
        ctx.lineTo(x, y + arm);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    };

    const paint = (now: number) => {
      ctx.clearRect(0, 0, width, height);
      const t = (now - started) / 1000;
      const vx = width * 0.5;
      const vy = height * 0.42;
      const depth = Math.min(scrollY / 2800, 1);
      const speeds = [0.018, 0.046, 0.092];
      const zooms = [0.035, 0.07, 0.12];
      const drifts = [4, 10, 18];

      if (!reduced) {
        pointerX += (targetX - pointerX) * 0.045;
        pointerY += (targetY - pointerY) * 0.045;
      }

      for (const star of stars) {
        const zoom = 1 + depth * zooms[star.layer];
        const x =
          vx +
          (star.x - vx) * zoom +
          pointerX * drifts[star.layer] -
          ((scrollY * speeds[star.layer]) % (width + 40)) * 0.08;
        let y =
          vy +
          (star.y - vy) * zoom +
          pointerY * drifts[star.layer] +
          scrollY * speeds[star.layer];
        y = ((y % (height + 24)) + (height + 24)) % (height + 24) - 12;
        const wrappedX = ((x % (width + 24)) + (width + 24)) % (width + 24) - 12;
        const twinkle = reduced ? 1 : 0.72 + 0.28 * Math.sin(t * star.twinkle + star.phase);
        drawStar(star, wrappedX, y, star.alpha * twinkle);
      }

      for (const mote of dust) {
        if (!reduced) {
          mote.x += mote.vx;
          mote.y += mote.vy;
          if (mote.x < -4) mote.x = width + 4;
          if (mote.x > width + 4) mote.x = -4;
          if (mote.y < -4) mote.y = height + 4;
          if (mote.y > height + 4) mote.y = -4;
        }
        ctx.globalAlpha = mote.alpha;
        ctx.fillStyle = "#e2e2e6";
        ctx.beginPath();
        ctx.arc(mote.x, mote.y, mote.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
      }
    };

    const loop = (now: number) => {
      if (!running) return;
      scrollY = window.scrollY;
      paint(now);
      raf = window.requestAnimationFrame(loop);
    };

    const onScroll = () => {
      scrollY = window.scrollY;
      if (reduced) paint(performance.now());
    };

    const onPointer = (event: PointerEvent) => {
      if (reduced || event.pointerType !== "mouse") return;
      targetX = (event.clientX / window.innerWidth - 0.5) * 2;
      targetY = (event.clientY / window.innerHeight - 0.5) * 2;
    };

    resize();
    paint(performance.now());
    if (!reduced) raf = window.requestAnimationFrame(loop);

    window.addEventListener("resize", resize);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointermove", onPointer, { passive: true });

    return () => {
      running = false;
      window.cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onPointer);
    };
  }, []);

  return <canvas ref={ref} className="starfield" aria-hidden="true" />;
}
