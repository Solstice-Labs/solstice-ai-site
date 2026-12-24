import { useRef, type MouseEvent } from "react";
import { Link } from "react-router-dom";

export type FlowingItem = {
  title: string;
  label: string;
  description: string;
  to: string;
};

function closestEdge(event: MouseEvent<HTMLElement>) {
  const rect = event.currentTarget.getBoundingClientRect();
  const y = event.clientY - rect.top;
  return y < rect.height / 2 ? "top" : "bottom";
}

export function FlowingMenu({ items }: { items: FlowingItem[] }) {
  const reduced =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  return (
    <nav className="flowing-menu" aria-label="Site chapters">
      {items.map((item) => (
        <FlowRow key={item.to} item={item} reduced={reduced} />
      ))}
    </nav>
  );
}

function FlowRow({ item, reduced }: { item: FlowingItem; reduced: boolean }) {
  const rowRef = useRef<HTMLAnchorElement>(null);
  const fillRef = useRef<HTMLSpanElement>(null);
  const innerRef = useRef<HTMLSpanElement>(null);

  const slide = (edge: "top" | "bottom", entering: boolean) => {
    const fill = fillRef.current;
    const inner = innerRef.current;
    if (!fill || !inner || reduced) return;
    const hidden = edge === "top" ? "-101%" : "101%";
    const counter = edge === "top" ? "101%" : "-101%";
    if (entering) {
      fill.style.transition = "none";
      inner.style.transition = "none";
      fill.style.transform = `translate3d(0, ${hidden}, 0)`;
      inner.style.transform = `translate3d(0, ${counter}, 0)`;
      void fill.offsetHeight;
      fill.style.transition = "";
      inner.style.transition = "";
      fill.style.transform = "translate3d(0, 0, 0)";
      inner.style.transform = "translate3d(0, 0, 0)";
    } else {
      fill.style.transform = `translate3d(0, ${hidden}, 0)`;
      inner.style.transform = `translate3d(0, ${counter}, 0)`;
    }
  };

  return (
    <Link
      ref={rowRef}
      className="flow-row"
      to={item.to}
      onMouseEnter={(event) => slide(closestEdge(event), true)}
      onMouseLeave={(event) => slide(closestEdge(event), false)}
      onFocus={() => slide("top", true)}
      onBlur={() => slide("top", false)}
    >
      <span className="flow-title">{item.title}</span>
      <span className="flow-meta">
        <span>{item.label}</span>
        <span aria-hidden="true">↗</span>
      </span>
      <span className="flow-fill" ref={fillRef} aria-hidden="true">
        <span className="flow-fill-inner" ref={innerRef}>
          <span>{item.description}</span>
          <span>↗</span>
        </span>
      </span>
    </Link>
  );
}
