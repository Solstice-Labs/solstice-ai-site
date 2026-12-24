import { useState } from "react";
import { Reveal } from "../components/Reveal";
import { FAMS, HFD, TRACES } from "../data/content";

const PHASES = [
  ["Discovery", "Hundreds of queries across the Hub. 70+ candidate datasets surfaced."],
  ["Verification", "Every file inspected by hand. Weights, benchmarks and legacy dumps rejected."],
  ["Merge", "Universal processor decodes every schema family. Tool calls kept verbatim."],
  ["Dedup", "SHA-256 of normalized messages JSON. Within and across all 60 sources."],
  ["Shuffle", "Weighted round-robin. Proportional representation in every window."],
  ["Re-hash", "Full-stream verification. Zero duplicates, zero malformed rows."],
];

export function DataPage() {
  const [phase, setPhase] = useState(-1);
  const [count, setCount] = useState(0);
  const [trace, setTrace] = useState(0);
  const row = TRACES[trace];

  function run() {
    setPhase(-1);
    setCount(0);
    PHASES.forEach((_, i) => {
      window.setTimeout(() => setPhase(i), i * 420);
    });
    const t0 = performance.now();
    const tick = (now: number) => {
      const p = Math.min((now - t0) / 2600, 1);
      const e = 1 - Math.pow(1 - p, 3);
      setCount(Math.round(12586893 * e));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <Reveal>
            <h1>Data with a paper trail.</h1>
            <p className="lede" style={{ marginTop: 18 }}>
              Every source audited by hand. Every upstream author credited. Deduplication is exact, not
              fuzzy.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="wrap split even">
          <Reveal>
            <p className="muted">Project Solace, gated, May to August 2026</p>
            <h2>Solace-1.0-Omni</h2>
            <p className="lede" style={{ marginTop: 16 }}>
              12,586,893 unique frontier conversations from 60 hand-audited sources across seven model
              families. Universal schema merge, exact SHA-256 deduplication, weighted round-robin
              interleave, one JSONL.
            </p>
            <p className="muted">12.6M conversations, 60 sources, 137.7 GB raw, 34.3 GB packed</p>
            <div className="row">
              <a className="btn btn-primary" href={`${HFD}/Solace-1.0-Omni`} target="_blank" rel="noopener noreferrer">
                Open dataset
              </a>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="muted">Agentic traces, MIT</p>
            <h2>Complete-FABLE.5-traces-2M</h2>
            <p className="lede" style={{ marginTop: 16 }}>
              2,006,487 fully deduplicated coding and multi-step reasoning trajectories. Tool calls,
              reasoning content and full multi-turn histories preserved verbatim.
            </p>
            <p className="muted">2.0M rows, MIT licence</p>
            <div className="row">
              <a
                className="btn btn-primary"
                href={`${HFD}/Complete-FABLE.5-traces-2M`}
                target="_blank"
                rel="noopener noreferrer"
              >
                Open dataset
              </a>
            </div>
          </Reveal>
        </div>
        <div className="wrap">
          <p className="note">
            Two further corpora are published under the org, including Solace-270K-Golden-131K-SFT.
            Licences are declared in repository metadata. Solace is gated.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <Reveal>
            <h2>Six phases, sixty sources.</h2>
          </Reveal>
          <div className="panel-grid" style={{ marginTop: 36, gridTemplateColumns: "repeat(3, 1fr)" }}>
            {PHASES.map(([title, body], i) => (
              <div className="panel" key={title} style={{ opacity: phase >= i || phase < 0 ? 1 : 0.55 }}>
                <p className="muted">Phase {String(i + 1).padStart(2, "0")}</p>
                <h3>{title}</h3>
                <p className="prose" style={{ marginTop: 10 }}>
                  {body}
                </p>
              </div>
            ))}
          </div>
          <div className="row">
            <button className="btn btn-primary" onClick={run}>
              Run the pipeline
            </button>
            <p className="muted">rows sealed: {count.toLocaleString("en-US")} / 12,586,893</p>
          </div>
          <div className="bars" style={{ marginTop: 40 }}>
            {[
              ["Raw ingested", 16032427, 100],
              ["Duplicates purged", 3445534, 21.5],
              ["Clean yield", 12586893, 78.5],
            ].map(([name, value, pct]) => (
              <div className="bar-row" key={String(name)}>
                <span className="nm">{name}</span>
                <div className="bar-track">
                  <i style={{ width: `${pct}%` }} />
                </div>
                <span className="vl">{Number(value).toLocaleString("en-US")}</span>
              </div>
            ))}
          </div>
          <p className="note">
            16,032,427 rows ingested from 60 sources. 3,445,534 byte-identical copies purged. 12,586,893
            survive, a 78.5% yield, verified by full-stream re-hash.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <Reveal>
            <h2>Eight buckets, seven families.</h2>
          </Reveal>
          <div className="bars" style={{ marginTop: 36 }}>
            {FAMS.map(([name, sources]) => (
              <div className="bar-row" key={name}>
                <span className="nm">{name}</span>
                <div className="bar-track">
                  <i style={{ width: `${(sources / 15) * 100}%` }} />
                </div>
                <span className="vl">{sources}</span>
              </div>
            ))}
          </div>
          <div className="table-wrap" style={{ marginTop: 28 }}>
            <table>
              <thead>
                <tr>
                  <th>Family</th>
                  <th>Sources</th>
                  <th>Focus</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>GLM-5.2</td>
                  <td>15</td>
                  <td>OpenHands agent rollouts, on-policy regeneration, ARC traces</td>
                </tr>
                <tr>
                  <td>Claude Fable 5</td>
                  <td>12</td>
                  <td>Agentic coding, SFT, harmonized debugging traces</td>
                </tr>
                <tr>
                  <td>DeepSeek V4 Pro 0813</td>
                  <td>9</td>
                  <td>Math and STEM, ResearchMath, real SWE-bench replays</td>
                </tr>
                <tr>
                  <td>GPT-5.6 Sol</td>
                  <td>7</td>
                  <td>Coding, debugging, ARC-AGI3 abstract reasoning</td>
                </tr>
                <tr>
                  <td>GPT-5.5 Codex</td>
                  <td>7</td>
                  <td>ARC-AGI3, code generation, agent traces</td>
                </tr>
                <tr>
                  <td>Kimi K3 / Opus 4.7</td>
                  <td>6</td>
                  <td>Reasoning specialists, Django SWE-agent, multi-model</td>
                </tr>
                <tr>
                  <td>Qwen 3.8-Max</td>
                  <td>3</td>
                  <td>Cross-architecture multi-teacher distillation</td>
                </tr>
                <tr>
                  <td>Manusagents</td>
                  <td>1</td>
                  <td>Seven-model distillation mixture</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap split">
          <Reveal>
            <h2>What a row looks like.</h2>
            <p className="lede" style={{ marginTop: 16 }}>
              Every example is a single JSON line in OpenAI messages format, tagged with source and
              model. These three excerpts follow the real schema.
            </p>
            <div className="table-wrap" style={{ marginTop: 24 }}>
              <table>
                <thead>
                  <tr>
                    <th>Field</th>
                    <th>Type</th>
                    <th>Preserved</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>messages</td>
                    <td>array</td>
                    <td>full multi-turn history</td>
                  </tr>
                  <tr>
                    <td>source</td>
                    <td>string</td>
                    <td>upstream repo id</td>
                  </tr>
                  <tr>
                    <td>model</td>
                    <td>string</td>
                    <td>originating teacher</td>
                  </tr>
                  <tr>
                    <td>tool_calls</td>
                    <td>array</td>
                    <td>verbatim arguments</td>
                  </tr>
                  <tr>
                    <td>reasoning_content</td>
                    <td>string</td>
                    <td>untruncated</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="console">
              <div className="console-head">
                <span>
                  row {trace + 1} / {TRACES.length}
                </span>
                <div className="row" style={{ marginTop: 0 }}>
                  <button className="chip" onClick={() => setTrace((t) => (t + TRACES.length - 1) % TRACES.length)}>
                    Previous
                  </button>
                  <button className="chip" onClick={() => setTrace((t) => (t + 1) % TRACES.length)}>
                    Next
                  </button>
                </div>
              </div>
              <pre>{JSON.stringify(row, null, 2)}</pre>
              <div className="console-foot">Illustrative excerpts. Full rows are on the Hub.</div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
