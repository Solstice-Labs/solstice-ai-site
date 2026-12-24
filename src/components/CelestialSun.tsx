import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

export function CelestialSun({
  variant = "hero",
  still = false,
}: {
  variant?: "hero" | "band" | "eclipse";
  still?: boolean;
}) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(
    scrollYProgress,
    [0, 1],
    variant === "hero" ? [0, 86] : variant === "eclipse" ? [48, -28] : [24, -36],
  );
  const scale = useTransform(
    scrollYProgress,
    [0, 0.45, 1],
    variant === "eclipse" ? [0.86, 1.08, 1.02] : variant === "hero" ? [1, 1.06, 1.12] : [0.96, 1.02, 1.06],
  );
  const opacity = useTransform(scrollYProgress, [0, 0.35, 0.7, 1], [0.35, 1, 0.92, 0.42]);
  const totality = useTransform(scrollYProgress, [0.15, 0.48, 0.78], [0.2, 1, 0.55]);
  const motionOff = reduced || still;

  const rays = Array.from({ length: 18 }, (_, i) => i * 20);

  return (
    <div ref={ref} className={`celestial celestial-${variant}`} aria-hidden="true">
      <motion.div className="celestial-stage" style={motionOff ? undefined : { y, scale, opacity }}>
        <div className="celestial-corona celestial-corona-outer" />
        <div className="celestial-corona celestial-corona-mid" />
        <div className="celestial-corona celestial-corona-core" />
        <svg className="celestial-orbits" viewBox="0 0 640 640">
          <circle cx="320" cy="320" r="168" />
          <circle cx="320" cy="320" r="214" />
          <circle cx="320" cy="320" r="268" />
          <ellipse cx="320" cy="320" rx="292" ry="118" transform="rotate(-18 320 320)" />
          <ellipse cx="320" cy="320" rx="248" ry="92" transform="rotate(28 320 320)" />
        </svg>
        <div className="celestial-disc" />
        <motion.div className="celestial-totality" style={motionOff ? undefined : { opacity: totality }} />
        <div className="celestial-rim" />
        <svg className="celestial-rays" viewBox="0 0 640 640">
          {rays.map((deg) => (
            <line
              key={deg}
              x1="320"
              y1="78"
              x2="320"
              y2="148"
              transform={`rotate(${deg} 320 320)`}
            />
          ))}
        </svg>
      </motion.div>
    </div>
  );
}
