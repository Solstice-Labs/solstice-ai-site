import { useEffect, useRef, useState } from "react";
import DitherVeil from "./DitherVeil";

const SRC = `${import.meta.env.BASE_URL}images/creation-of-adam-full.jpg`;

function clamp(n: number, min = 0, max = 1) {
  return Math.min(max, Math.max(min, n));
}

function ease(t: number) {
  return 1 - Math.pow(1 - clamp(t), 3);
}

export function CreationJigsawFinale() {
  const outerRef = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const outer = outerRef.current;
    if (!outer) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;

    const read = () => {
      if (reduced) {
        setProgress(1);
        return;
      }
      const rect = outer.getBoundingClientRect();
      const span = Math.max(1, outer.offsetHeight - window.innerHeight);
      setProgress(clamp(-rect.top / span));
    };

    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(read);
    };

    read();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const approach = ease(progress / 0.62);
  const joined = progress >= 0.62;
  const leftShift = (1 - approach) * -46;
  const rightShift = (1 - approach) * 46;
  const veilOpacity = ease((progress - 0.58) / 0.16);

  return (
    <section ref={outerRef} className="jigsaw-finale" aria-label="The Creation of Adam">
      <div className="jigsaw-sticky">
        <div
          className="jigsaw-halves"
          style={{ opacity: joined ? 1 - veilOpacity : 1 }}
          aria-hidden={joined}
        >
          <div
            className="jigsaw-half jigsaw-half-left"
            style={{ transform: `translate3d(${leftShift}vw, 0, 0)` }}
          >
            <img src={SRC} alt="" />
          </div>
          <div
            className="jigsaw-half jigsaw-half-right"
            style={{ transform: `translate3d(${rightShift}vw, 0, 0)` }}
          >
            <img src={SRC} alt="" />
          </div>
        </div>
        <div
          className="jigsaw-veil"
          style={{
            opacity: veilOpacity,
            pointerEvents: joined ? "auto" : "none",
          }}
        >
          <DitherVeil
            src={SRC}
            fit="contain"
            pattern="atkinson"
            pixelSize={2}
            palette="duotone"
            inkColor="#F5F5F7"
            paperColor="#0C0C0E"
            contrast={1.18}
            brightness={0.02}
            revealRadius={210}
            softness={0.68}
            linger={1.6}
            rimColor="#C5C6CC"
            rim={0.65}
            clickBurst
            wander={false}
          />
        </div>
        <p className="jigsaw-caption">Ad Astra, Always.</p>
      </div>
    </section>
  );
}
