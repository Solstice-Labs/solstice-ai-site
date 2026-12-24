import { useReducedMotion } from "motion/react";
import { useRef, type ReactNode } from "react";

export function Magnetic({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);

  return (
    <div
      ref={ref}
      className={className}
      onMouseMove={(event) => {
        if (reduced) return;
        const node = ref.current;
        if (!node) return;
        const rect = node.getBoundingClientRect();
        const x = event.clientX - rect.left - rect.width / 2;
        const y = event.clientY - rect.top - rect.height / 2;
        node.style.transform = `translate(${x * 0.18}px, ${y * 0.22}px)`;
      }}
      onMouseLeave={() => {
        const node = ref.current;
        if (node) node.style.transform = "translate(0px, 0px)";
      }}
      style={{
        display: "inline-flex",
        transition: reduced ? undefined : "transform 0.35s cubic-bezier(0.22, 1, 0.36, 1)",
      }}
    >
      {children}
    </div>
  );
}
