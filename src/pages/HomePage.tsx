import { Link } from "react-router-dom";
import { CelestialSun } from "../components/CelestialSun";
import { CreationJigsawFinale } from "../components/CreationJigsawFinale";
import { Magnetic } from "../components/Magnetic";
import { Reveal } from "../components/Reveal";
import { FLAGSHIPS } from "../data/content";

export function HomePage() {
  return (
    <>
      <section className="hero">
        <CelestialSun variant="hero" />
        <div className="hero-glow" />
        <div className="wrap">
          <div className="hero-copy">
            <Reveal>
              <h1>
                <span className="hero-line">Ad Astra,</span>
                <span className="hero-line">Always.</span>
              </h1>
            </Reveal>
            <Reveal delay={0.16}>
              <div className="row">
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
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section eclipse-stage">
        <CelestialSun variant="eclipse" />
        <div className="wrap">
          <Reveal>
            <h2>The light turns back.</h2>
          </Reveal>
        </div>
      </section>

      <section className="section chapter">
        <div className="wrap">
          <Reveal>
            <h2>Models.</h2>
          </Reveal>
          <div className="chapter-rows">
            {FLAGSHIPS.map((item) => (
              <a
                key={item.href}
                className="chapter-row"
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>{item.title}</span>
                <span aria-hidden="true">→</span>
              </a>
            ))}
          </div>
          <Link className="chapter-quiet" to="/models">
            All models
          </Link>
        </div>
      </section>

      <section className="light-band">
        <div className="wrap split">
          <Reveal>
            <h2>Protium.</h2>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="row">
              <Link className="btn btn-primary" to="/protium">
                Open Protium
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section chapter">
        <div className="wrap chapter-pair">
          <Reveal>
            <Link className="chapter-link" to="/anvil">
              <h2>Anvil.</h2>
            </Link>
          </Reveal>
          <Reveal delay={0.08}>
            <Link className="chapter-link chapter-link-end" to="/data">
              <h2>Solace.</h2>
            </Link>
          </Reveal>
        </div>
      </section>

      <CreationJigsawFinale />
    </>
  );
}
