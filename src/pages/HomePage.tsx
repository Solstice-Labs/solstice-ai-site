import { Link } from "react-router-dom";
import { CelestialSun } from "../components/CelestialSun";
import { CountUp } from "../components/CountUp";
import { CreationJigsawFinale } from "../components/CreationJigsawFinale";
import { Magnetic } from "../components/Magnetic";
import { Reveal } from "../components/Reveal";
import { Spotlight } from "../components/Spotlight";
import { BENCH, FLAGSHIPS, HF } from "../data/content";
import { fmtK } from "../lib/format";
import { findLive, useLeaderboard } from "../lib/useLeaderboard";

export function HomePage() {
  const { models } = useLeaderboard();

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

      <section className="section">
        <div className="wrap split">
          <Reveal>
            <h2>Solace.</h2>
          </Reveal>
        </div>
        <div className="wrap metric-grid" style={{ marginTop: 72 }}>
          <Reveal className="metric">
            <div className="num">
              <CountUp value={7} />
            </div>
            <h3>Teacher families</h3>
          </Reveal>
          <Reveal className="metric" delay={0.06}>
            <div className="num">
              <CountUp value={60} />
            </div>
            <h3>Audited sources</h3>
          </Reveal>
          <Reveal className="metric" delay={0.12}>
            <div className="num">
              <CountUp value={12586893} compact />
            </div>
            <h3>Conversations</h3>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <Reveal>
            <h2>Three layers.</h2>
          </Reveal>
          <div className="panel-grid" style={{ marginTop: 48 }}>
            <Reveal className="layer-card">
              <Spotlight>
                <p className="muted">Corpora</p>
                <h3>Project Solace</h3>
                <p className="muted" style={{ marginTop: 12 }}>60 sources · SHA-256</p>
                <Link to="/data" className="btn btn-ghost">
                  Open the corpora
                </Link>
              </Spotlight>
            </Reveal>
            <Reveal className="layer-card" delay={0.06}>
              <Spotlight>
                <p className="muted">Weights</p>
                <h3>Precision ladders</h3>
                <p className="muted" style={{ marginTop: 12 }}>NVFP4 · MXFP4 · AWQ · MLX · GGUF</p>
                <Link to="/research" className="btn btn-ghost">
                  See the ladders
                </Link>
              </Spotlight>
            </Reveal>
            <Reveal className="layer-card" delay={0.12}>
              <Spotlight>
                <p className="muted">Runtime</p>
                <h3>Anvil</h3>
                <p className="muted" style={{ marginTop: 12 }}>88.4 GB → 12.4 GB at 1M tokens</p>
                <Link to="/anvil" className="btn btn-ghost">
                  Open the playground
                </Link>
              </Spotlight>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap split even">
          <Reveal>
            <h2>A million tokens.</h2>
            <p className="note">
              TurboQuant, QJL and PolarQuant, Zandieh, Daliri, Hadian and Mirrokni, ICLR 2026.
            </p>
            <div className="row">
              <Link className="btn btn-primary" to="/anvil">
                Open the KV playground
              </Link>
              <a
                className="btn btn-ghost"
                href="https://arxiv.org/abs/2504.19874"
                target="_blank"
                rel="noopener noreferrer"
              >
                Read the paper
              </a>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <Spotlight>
              <div className="metric">
                <div className="num">88.4</div>
                <h3>GB FP16 at 1M tokens</h3>
              </div>
              <hr className="rule" style={{ margin: "28px 0" }} />
              <div className="metric">
                <div className="num">12.4</div>
                <h3>GB headline cache</h3>
              </div>
            </Spotlight>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <Reveal>
            <div className="split">
              <h2>Flagship checkpoints.</h2>
            </div>
          </Reveal>
          <div className="stack" style={{ marginTop: 48 }}>
            {FLAGSHIPS.map((item, i) => {
              const live = findLive(models, item.needle);
              const downloads = live?.alltime ?? item.downloads;
              const likes = live?.likes ?? item.likes;
              return (
                <Reveal key={item.href} delay={i * 0.05}>
                  <Spotlight>
                    <p className="muted">{item.kicker}</p>
                    <p className="muted" style={{ marginTop: 8 }}>
                      {item.family}
                    </p>
                    <h3 style={{ marginTop: 8 }}>{item.title}</h3>
                    <div className="meta-stack" style={{ marginTop: 16 }}>
                      <span>{fmtK(downloads)} downloads</span>
                      <span>{likes} likes</span>
                      <span>{item.format}</span>
                    </div>
                    <a
                      className="btn btn-ghost"
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ marginTop: 18 }}
                    >
                      View release
                    </a>
                  </Spotlight>
                </Reveal>
              );
            })}
          </div>
          <div className="row">
            <Link className="btn btn-primary" to="/leaderboard">
              Open the live leaderboard
            </Link>
          </div>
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

      <section className="section">
        <div className="wrap">
          <Reveal>
            <h2>Project Solace.</h2>
          </Reveal>
          <div className="metric-grid" style={{ marginTop: 64 }}>
            <Reveal className="metric">
              <div className="num">
                <CountUp value={12586893} compact />
              </div>
              <h3>Solace conversations</h3>
              <p>60 audited sources, 137.7 GB raw, 34.3 GB packed.</p>
            </Reveal>
            <Reveal className="metric" delay={0.06}>
              <div className="num">
                <CountUp value={3445534} compact />
              </div>
              <h3>Duplicates purged</h3>
              <p>21.5% of ingested rows were byte-identical overlap across datasets.</p>
            </Reveal>
            <Reveal className="metric" delay={0.12}>
              <div className="num">
                <CountUp value={2006487} compact />
              </div>
              <h3>FABLE.5 traces</h3>
              <p>Deduplicated coding and reasoning trajectories, MIT licensed.</p>
            </Reveal>
          </div>
          <div className="row">
            <Link className="btn btn-ghost" to="/data">
              Inspect the corpora
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <Reveal>
            <h2>Seven disciplines.</h2>
            <p className="muted" style={{ marginTop: 18 }}>
              Qwen3.8-27B TURBO vs Claude Opus 4.6 Max · 256K and 1M · temperature 1.0 · top_p 0.95
            </p>
          </Reveal>
          <div className="bench" style={{ marginTop: 48 }}>
            {BENCH.map(([name, focus, ours, theirs]) => (
              <Reveal key={name}>
                <div className="bench-item">
                  <h3>{name}</h3>
                  <p className="muted">{focus}</p>
                  <div className="bench-pair">
                    <div className="bench-line">
                      <span>Solstice</span>
                      <div className="bar-track">
                        <i style={{ width: `${ours}%` }} />
                      </div>
                      <span>{ours}</span>
                    </div>
                    <div className="bench-line">
                      <span>Opus 4.6</span>
                      <div className="bar-track">
                        <i
                          style={{
                            width: `${theirs}%`,
                            background: "linear-gradient(90deg, #55565c, #A1A2A8)",
                          }}
                        />
                      </div>
                      <span>{theirs}</span>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
          <p className="note">
            Evaluation harness and figures published by Solstice-AI at{" "}
            <a href="https://solsticeai.ml">solsticeai.ml</a>. ARC-C reported at 735 (8-bit) / 719
            (4-bit); ARC-E at 882.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="wrap split">
          <Reveal>
            <h2>Local only.</h2>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="list-plain">
              <div className="list-row">
                <div>
                  <h3>Zero egress</h3>
                </div>
              </div>
              <div className="list-row">
                <div>
                  <h3>Fixed-cost silicon</h3>
                </div>
              </div>
              <div className="list-row">
                <div>
                  <h3>Deterministic weights</h3>
                </div>
              </div>
              <div className="list-row">
                <div>
                  <h3>Full lineage</h3>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <Reveal>
            <h2>Licences.</h2>
          </Reveal>
          <p className="note">
            Decensored Heretic and Uncensored releases are published for red-teaming, alignment and
            reproducibility research with full recipes and checksums. You are responsible for deploying
            them under each release licence and applicable law.
          </p>
        </div>
      </section>

      <section className="light-band">
        <CelestialSun variant="band" />
        <div className="wrap">
          <Reveal>
            <h2>The sun is up.</h2>
            <div className="row">
              <a className="btn btn-primary" href={HF} target="_blank" rel="noopener noreferrer">
                Browse the org
              </a>
              <a
                className="btn btn-ghost"
                href="https://huggingface.co/spaces/Solstice-AI/Mission-Control"
                target="_blank"
                rel="noopener noreferrer"
              >
                Mission Control
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      <CreationJigsawFinale />
    </>
  );
}
