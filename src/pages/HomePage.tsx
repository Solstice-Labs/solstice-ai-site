import { Link } from "react-router-dom";
import { CelestialSun } from "../components/CelestialSun";
import { CountUp } from "../components/CountUp";
import { DitherVeil } from "../components/DitherVeil";
import { Magnetic } from "../components/Magnetic";
import { Reveal } from "../components/Reveal";
import { Spotlight } from "../components/Spotlight";
import { BENCH, FLAGSHIPS, HELIOS_VEIL_SRC, HF } from "../data/content";
import { fmtK } from "../lib/format";
import { findLive, useLeaderboard } from "../lib/useLeaderboard";

export function HomePage() {
  const { models } = useLeaderboard();

  return (
    <>
      <section className="hero">
        <CelestialSun />
        <div className="hero-glow" />
        <div className={`wrap hero-grid ${HELIOS_VEIL_SRC ? "has-veil" : ""}`}>
          <Reveal>
            <h1>
              Ad Astra,
              <br />
              Always.
            </h1>
            <p className="hero-sub">Efficient intelligence. Built for the real world.</p>
            <p className="lede" style={{ marginTop: 22 }}>
              We audit frontier reasoning, compress it, and publish every layer: corpora, weights,
              runtime, and recipes.
            </p>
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
          {HELIOS_VEIL_SRC ? (
            <DitherVeil
              imageSrc={HELIOS_VEIL_SRC}
              alt="Classical sculpture revealed through a titanium dither veil"
              className="hero-veil"
            />
          ) : null}
        </div>
      </section>

      <section className="section interlude">
        <div className="wrap">
          <Reveal>
            <p className="classical epigraph">Solstitium</p>
            <h2>The light turns back.</h2>
            <p className="lede" style={{ marginTop: 18 }}>
              The hour the dark begins to yield.
            </p>
          </Reveal>
          <div className="epigraph-grid">
            <Reveal>
              <p className="classical">Ignis</p>
              <p>Fire carried down. What remains is the ratio.</p>
            </Reveal>
            <Reveal delay={0.06}>
              <p className="classical">Ratio</p>
              <p>Measure first. Then let the mind ascend.</p>
            </Reveal>
            <Reveal delay={0.12}>
              <p className="classical">Ad astra</p>
              <p>Through the hard road, the stars.</p>
            </Reveal>
          </div>
          {HELIOS_VEIL_SRC ? (
            <DitherVeil
              imageSrc={HELIOS_VEIL_SRC}
              alt="Museum sculpture under a dither veil"
              className="interlude-veil"
            />
          ) : null}
        </div>
      </section>

      <section className="section">
        <div className="wrap split">
          <Reveal>
            <h2>Brute-force scale is failing.</h2>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="lede">
              Distilling from one proprietary teacher inherits its blind spots. Consensus across many
              teachers is how reasoning survives the transfer.
            </p>
          </Reveal>
        </div>
        <div className="wrap metric-grid" style={{ marginTop: 72 }}>
          <Reveal className="metric">
            <div className="num">
              <CountUp value={7} />
            </div>
            <h3>Teacher families</h3>
            <p>Audited sources drawn from seven frontier families, not a single closed voice.</p>
          </Reveal>
          <Reveal className="metric" delay={0.06}>
            <div className="num">
              <CountUp value={60} />
            </div>
            <h3>Audited sources</h3>
            <p>Each file inspected by hand before it entered Project Solace.</p>
          </Reveal>
          <Reveal className="metric" delay={0.12}>
            <div className="num">
              <CountUp value={12586893} compact />
            </div>
            <h3>Conversations</h3>
            <p>Unique rows after exact SHA-256 deduplication.</p>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <Reveal>
            <h2>Three layers, one open stack.</h2>
            <p className="lede" style={{ marginTop: 20 }}>
              We do not train frontier models. We build the post-training infrastructure that makes
              frontier reasoning run on silicon you already own.
            </p>
          </Reveal>
          <div className="panel-grid" style={{ marginTop: 48 }}>
            <Reveal className="layer-card">
              <Spotlight>
                <p className="muted">Corpora</p>
                <h3>Audited data</h3>
                <p className="prose" style={{ marginTop: 12 }}>
                  Project Solace: 60 hand-audited sources across seven frontier families, merged
                  through a universal schema processor, exact-deduplicated by SHA-256, then re-hashed.
                </p>
                <Link to="/data" className="btn btn-ghost">
                  Open the corpora
                </Link>
              </Spotlight>
            </Reveal>
            <Reveal className="layer-card" delay={0.06}>
              <Spotlight>
                <p className="muted">Weights</p>
                <h3>Precision ladders</h3>
                <p className="prose" style={{ marginTop: 12 }}>
                  NVFP4, MXFP4, AWQ W4A16, Apple MLX oQ4e, oQ6e, oQ8e and GGUF rungs with baked-in MTP
                  speculative heads. Each checkpoint carries its calibration lineage.
                </p>
                <Link to="/research" className="btn btn-ghost">
                  See the ladders
                </Link>
              </Spotlight>
            </Reveal>
            <Reveal className="layer-card" delay={0.12}>
              <Spotlight>
                <p className="muted">Runtime</p>
                <h3>Anvil</h3>
                <p className="prose" style={{ marginTop: 12 }}>
                  A single-binary terminal engine wiring Google Research TurboQuant into local
                  inference. A million tokens of KV cache collapses from 88.4 GB of FP16 into roughly
                  fourteen.
                </p>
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
            <h2>A million tokens, on one card.</h2>
            <p className="lede" style={{ marginTop: 20 }}>
              The bottleneck was never parameters. It was the key-value cache. At a million tokens an
              FP16 cache demands 88.4 GB. TurboQuant rotates the vectors with a Fast Walsh-Hadamard
              transform, quantizes the residual with QJL, and the same context fits in 12.4 GB.
            </p>
            <p className="note">
              TurboQuant, QJL and PolarQuant are Google Research algorithms by Zandieh, Daliri, Hadian
              and Mirrokni, ICLR 2026. Anvil integrates them.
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
                <h3>GB with the published headline cache</h3>
              </div>
            </Spotlight>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <Reveal>
            <div className="split">
              <h2>Three flagship checkpoints.</h2>
              <p className="lede">
                The releases people actually pull. Live download counts come from the Hugging Face Hub
                when it answers.
              </p>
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
                    <p className="prose" style={{ marginTop: 12 }}>
                      {item.body}
                    </p>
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
            <h2>Think as hard as the problem deserves.</h2>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="lede">
              Protium is named for hydrogen-1: one proton, zero neutrons, zero dead weight. It anchors
              the verification target at token one, reasons forward, and exits when correctness is
              verified.
            </p>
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
            <h2>Data with a paper trail.</h2>
            <p className="lede" style={{ marginTop: 18 }}>
              Every row accounted for. Deduplication is exact. If two examples differ in any way, they
              both stay.
            </p>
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
            <h2>Seven published disciplines.</h2>
            <p className="lede" style={{ marginTop: 18 }}>
              Qwen3.8-27B TURBO Cold Fusion against Claude Opus 4.6 Max, under the Claude Code
              benchmark harness at 256K and 1M context, temperature 1.0, top_p 0.95.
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
                            background: "linear-gradient(90deg, #767166, #B4AFA3)",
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
            <h2>Your prompts stay inside.</h2>
            <p className="lede" style={{ marginTop: 18 }}>
              Air-gapped labs, hospital clusters, corporate VPCs. A rented API can change its weights,
              raise its price, or read your data.
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="list-plain">
              <div className="list-row">
                <div>
                  <h3>Zero egress</h3>
                  <p className="muted">Prompts, codebases and records stay inside your boundary.</p>
                </div>
              </div>
              <div className="list-row">
                <div>
                  <h3>Fixed-cost silicon</h3>
                  <p className="muted">No per-token toll. Hardware you already bought.</p>
                </div>
              </div>
              <div className="list-row">
                <div>
                  <h3>Deterministic weights</h3>
                  <p className="muted">Cryptographic hashes. A checkpoint that cannot silently drift.</p>
                </div>
              </div>
              <div className="list-row">
                <div>
                  <h3>Full lineage</h3>
                  <p className="muted">Every upstream author named. Every borrowed algorithm credited.</p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <Reveal>
            <h2>The frontier should not sit behind closed APIs.</h2>
            <p className="lede" style={{ marginTop: 20 }}>
              Solstice is the turning point, the moment the light returns. Open datasets, open weights,
              open runtime, open science.
            </p>
          </Reveal>
          <div className="panel-grid" style={{ marginTop: 48, gridTemplateColumns: "repeat(2, 1fr)" }}>
            <Spotlight>
              <h3>Multi-teacher neutrality</h3>
              <p className="prose" style={{ marginTop: 10 }}>
                Balanced consensus across architectures, never a single proprietary voice.
              </p>
            </Spotlight>
            <Spotlight>
              <h3>Radical transparency</h3>
              <p className="prose" style={{ marginTop: 10 }}>
                Full archives, recipes and checksums. No gated previews, no silent edits.
              </p>
            </Spotlight>
            <Spotlight>
              <h3>Local sovereignty</h3>
              <p className="prose" style={{ marginTop: 10 }}>
                Optimised for commodity hardware, down to sub-8B students on one GPU.
              </p>
            </Spotlight>
            <Spotlight>
              <h3>Credit upstream</h3>
              <p className="prose" style={{ marginTop: 10 }}>
                Google quantization, DavidAU calibration, p-e-w Heretic, all named.
              </p>
            </Spotlight>
          </div>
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
            <p className="lede" style={{ marginTop: 16 }}>
              Open releases are waiting on the Hub. Pull one down, point your runtime at it, and watch
              it think.
            </p>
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
    </>
  );
}
