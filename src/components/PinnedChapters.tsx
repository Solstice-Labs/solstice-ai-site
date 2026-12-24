import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { useRef, useState } from "react";
import { Link } from "react-router-dom";

const CHAPTERS = [
  {
    id: "models",
    title: "Models.",
    line: "Open checkpoints, published on the Hub.",
    notes: ["Cold Fusion for Blackwell.", "Protium for the large mixture.", "oQ8e for Apple silicon."],
    to: "/models",
    link: "Models",
    tone: "dark",
  },
  {
    id: "protium",
    title: "Protium.",
    line: "A local runtime that decides when an answer is finished.",
    notes: ["The objective stays in view.", "Inference stays on the machine.", "The weights stay open."],
    to: "/protium",
    link: "Protium",
    tone: "dark",
  },
  {
    id: "anvil",
    title: "Anvil.",
    line: "Memory, cache, and context, sized before a model loads.",
    notes: ["Choose the cache mode.", "See whether the checkpoint fits.", "Set the context you actually need."],
    to: "/anvil",
    link: "Anvil",
    tone: "dark",
  },
  {
    id: "solace",
    title: "Solace.",
    line: "The conversation corpus, published for training.",
    notes: ["Sources checked by hand.", "Duplicates removed.", "Released on the Hub."],
    to: "/data",
    link: "Solace",
    tone: "light",
  },
] as const;

export function PinnedChapters() {
  const trackRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });
  useMotionValueEvent(scrollYProgress, "change", (value) => {
    const next = Math.min(CHAPTERS.length - 1, Math.floor(value * CHAPTERS.length));
    setActive(next);
  });

  const chapter = CHAPTERS[active];

  const go = (index: number) => {
    const track = trackRef.current;
    if (!track) return;
    const top = track.getBoundingClientRect().top + window.scrollY;
    const span = Math.max(1, track.offsetHeight - window.innerHeight);
    const target = top + (span * (index + 0.35)) / CHAPTERS.length;
    window.scrollTo({ top: target, behavior: "smooth" });
  };

  return (
    <section ref={trackRef} className="pillars-track" aria-label="Chapters">
      <div
        className={`pillars-sticky ${chapter.tone === "light" ? "is-light" : ""}`}
        data-chapter={chapter.id}
      >
        <div className="pillars-rail" role="tablist" aria-label="Chapter">
          {CHAPTERS.map((item, index) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={index === active}
              className={index === active ? "is-active" : ""}
              onClick={() => go(index)}
            >
              <span className="sr-only">{item.title}</span>
            </button>
          ))}
        </div>
        <div className="pillars-stage">
          <AnimatePresence mode="wait">
            <motion.div
              key={chapter.id}
              className="pillars-copy"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              <h2>{chapter.title}</h2>
              <p>{chapter.line}</p>
            </motion.div>
          </AnimatePresence>
          <AnimatePresence mode="wait">
            <motion.div
              key={`${chapter.id}-notes`}
              className="pillars-notes"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            >
              {chapter.notes.map((note) => (
                <p key={note}>{note}</p>
              ))}
              <Link className="pillars-link" to={chapter.to}>
                {chapter.link} →
              </Link>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
