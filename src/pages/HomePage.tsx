import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { Link } from "react-router-dom";
import { CelestialSun } from "../components/CelestialSun";
import { CreationJigsawFinale } from "../components/CreationJigsawFinale";
import { FlowingMenu } from "../components/FlowingMenu";
import { Magnetic } from "../components/Magnetic";
import { PinnedChapters } from "../components/PinnedChapters";
import { SplitText } from "../components/SplitText";

const MENU = [
  {
    title: "Models",
    label: "Hub",
    description: "Open checkpoints, ready to download.",
    to: "/models",
  },
  {
    title: "Protium",
    label: "Runtime",
    description: "Local inference that waits for a finished answer.",
    to: "/protium",
  },
  {
    title: "Anvil",
    label: "Planner",
    description: "Fit a model to the machine in front of you.",
    to: "/anvil",
  },
  {
    title: "Project Solace",
    label: "Corpus",
    description: "The published conversation dataset.",
    to: "/data",
  },
  {
    title: "Leaderboard",
    label: "Scores",
    description: "Measured results for the published models.",
    to: "/leaderboard",
  },
  {
    title: "Research",
    label: "Notes",
    description: "Drafting, verification, and cache work.",
    to: "/research",
  },
];

export function HomePage() {
  const reduced = useReducedMotion();
  const heroRef = useRef<HTMLElement>(null);
  const aboutRef = useRef<HTMLElement>(null);
  const { scrollYProgress: heroProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const eclipseScale = useTransform(heroProgress, [0, 1], [1, 0.92]);
  const eclipseY = useTransform(heroProgress, [0, 1], [0, 56]);
  const eclipseOpacity = useTransform(heroProgress, [0, 0.72, 1], [1, 0.82, 0.28]);

  const { scrollYProgress: aboutProgress } = useScroll({
    target: aboutRef,
    offset: ["start end", "end start"],
  });
  const weightsY = useTransform(aboutProgress, [0, 1], [40, -40]);
  const runtimeY = useTransform(aboutProgress, [0, 1], [64, -28]);

  return (
    <>
      <section ref={heroRef} className="hero-track">
        <div className="hero-sticky hero">
          <motion.div
            className="hero-eclipse"
            style={reduced ? undefined : { scale: eclipseScale, y: eclipseY, opacity: eclipseOpacity }}
          >
            <CelestialSun variant="hero" still />
          </motion.div>
          <div className="hero-glow" />
          <div className="wrap">
            <div className="hero-copy">
              <h1>
                <span className="hero-line">
                  <SplitText text="Ad Astra," />
                </span>
                <span className="hero-line">
                  <SplitText text="Always." delay={0.16} />
                </span>
              </h1>
              <motion.div
                className="row"
                initial={reduced ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
              >
                <Magnetic>
                  <Link className="btn btn-primary" to="/models">
                    Browse models
                  </Link>
                </Magnetic>
                <Magnetic>
                  <Link className="btn btn-ghost" to="/anvil">
                    Open Anvil
                  </Link>
                </Magnetic>
              </motion.div>
            </div>
          </div>
          <div className="scroll-cue" aria-hidden="true">
            <span>Scroll</span>
            <i />
          </div>
        </div>
      </section>

      <section ref={aboutRef} className="about-band">
        <div className="wrap about-grid">
          <div className="about-lead">
            <h2>Open weights. Built local.</h2>
            <p>The checkpoints, the corpus, and the runtime are meant to live on your machine.</p>
            <Link className="about-more" to="/systems">
              More about us →
            </Link>
          </div>
          <div className="about-notes">
            <motion.article style={reduced ? undefined : { y: weightsY }}>
              <h3>Weights</h3>
              <p>Published checkpoints you can download and run yourself.</p>
            </motion.article>
            <motion.article style={reduced ? undefined : { y: runtimeY }}>
              <h3>Runtime</h3>
              <p>Anvil sizes memory, cache, and context before a model loads.</p>
            </motion.article>
          </div>
        </div>
      </section>

      <PinnedChapters />

      <section className="initiatives-band">
        <div className="wrap">
          <FlowingMenu items={MENU} />
        </div>
      </section>

      <CreationJigsawFinale />
    </>
  );
}
