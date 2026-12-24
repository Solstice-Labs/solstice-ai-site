import { useEffect, useMemo, useState } from "react";
import { Reveal } from "../components/Reveal";
import { HF } from "../data/content";
import { clamp } from "../lib/format";
import { qualityRetention } from "../lib/kv";

const LADDER = [2, 3, 4, 4.5, 5, 6, 8];
const WORDS = [
  ["The", "gate", "closes", "early"],
  ["Draft", "tokens", "land", "free"],
  ["Verify", "once", "emit", "four"],
  ["Reason", "forward", "exit", "clean"],
];

export function ResearchPage() {
  const [params, setParams] = useState(748);
  const [bits, setBits] = useState(4.5);
  const [fmt, setFmt] = useState("gguf");
  const [ctx, setCtx] = useState(262);
  const [over, setOver] = useState(6);
  const [cal, setCal] = useState(true);
  const [draft, setDraft] = useState(true);
  const [playing, setPlaying] = useState(true);
  const [speed, setSpeed] = useState(1.6);
  const [cycle, setCycle] = useState(0);
  const [accepted, setAccepted] = useState(0);
  const [redraws, setRedraws] = useState(0);

  const calc = useMemo(() => {
    let gb = (params * bits) / 8 * (1 + over / 100);
    if (draft) gb += params * 0.012 + 1.2;
    return { gb, q: qualityRetention(bits, cal) };
  }, [params, bits, over, cal, draft]);

  useEffect(() => {
    if (!playing) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;
    const id = window.setInterval(() => {
      setCycle((c) => c + 1);
      setAccepted((n) => n + 3);
      setRedraws((n) => n + 1);
    }, 2600 / speed);
    return () => window.clearInterval(id);
  }, [playing, speed]);

  const words = WORDS[cycle % WORDS.length];

  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <Reveal>
            <h1>Every bit earns its place.</h1>
            <p className="lede" style={{ marginTop: 18 }}>
              Precision ladders, speculative velocity, reproducible decensoring, and science lines for
              genomics and single-cell biology.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <Reveal>
            <h2>Quantization lab.</h2>
            <p className="lede" style={{ marginTop: 16 }}>
              Weight maths is real. Quality retention is an illustrative curve, not a benchmark.
              Measured evals ship on each release card.
            </p>
          </Reveal>
          <div className="lab" style={{ marginTop: 32 }}>
            <div className="panel controls">
              <label className="field-label">
                Model
                <select className="field" value={params} onChange={(e) => setParams(Number(e.target.value))}>
                  <option value={27}>Qwen3.8, 27B dense</option>
                  <option value={748}>DeepSeek-V4.1, 748B MoE</option>
                  <option value={816}>Muse-Spark, 816B-A42B</option>
                  <option value={3.8}>Solace student, 3.8B</option>
                </select>
              </label>
              <label className="field-label">
                Bit width {bits.toFixed(1)} BPW
                <input type="range" min={2} max={8} step={0.5} value={bits} onChange={(e) => setBits(Number(e.target.value))} />
              </label>
              <label className="field-label">
                Format
                <select className="field" value={fmt} onChange={(e) => setFmt(e.target.value)}>
                  <option value="gguf">GGUF, UD/IQ ladder</option>
                  <option value="mlx">MLX, oQ mixed</option>
                  <option value="nvfp4">NVFP4, W4A16</option>
                  <option value="mxfp4">MXFP4, OCP</option>
                  <option value="awq">AWQ, W4A16 GEMM</option>
                </select>
              </label>
              <label className="field-label">
                Context horizon
                <select className="field" value={ctx} onChange={(e) => setCtx(Number(e.target.value))}>
                  <option value={4}>4K classic</option>
                  <option value={262}>262K extended</option>
                  <option value={1000}>1M YaRN</option>
                </select>
              </label>
              <label className="field-label">
                Container overhead {over}%
                <input type="range" min={0} max={16} value={over} onChange={(e) => setOver(Number(e.target.value))} />
              </label>
              <label>
                <input type="checkbox" checked={cal} onChange={(e) => setCal(e.target.checked)} /> NEO imatrix calibration
              </label>
              <label>
                <input type="checkbox" checked={draft} onChange={(e) => setDraft(e.target.checked)} /> Ship speculative draft
              </label>
            </div>
            <div className="panel">
              <div className="metric">
                <div className="num">{calc.gb.toFixed(1)}</div>
                <h3>GB weights</h3>
              </div>
              <p className="muted" style={{ marginTop: 12 }}>
                {bits.toFixed(1)} bpw {fmt.toUpperCase()}, {ctx >= 1000 ? "1M" : `${ctx}K`} horizon
              </p>
              <div className="bar-track" style={{ marginTop: 22, height: 16 }}>
                <i style={{ width: `${clamp((calc.gb / 192) * 100, 1.5, 100)}%` }} />
              </div>
              <p className="note">
                24 GB GPU: {calc.gb <= 24 ? "fits" : "over"}. 64 GB Mac: {calc.gb <= 64 ? "fits" : "over"}. 192 GB
                rack: {calc.gb <= 192 ? "fits" : "over"}.
              </p>
              <p className="muted">Illustrative quality retention {calc.q.toFixed(1)}%</p>
              <div className="bar-track" style={{ marginTop: 10 }}>
                <i style={{ width: `${calc.q}%` }} />
              </div>
              <pre className="console-body" style={{ marginTop: 18 }}>
                {JSON.stringify(
                  {
                    params_b: params,
                    bpw: bits,
                    format: fmt,
                    context: ctx >= 1000 ? "1M" : `${ctx}K`,
                    container_overhead_pct: over,
                    neo_imatrix: cal,
                    speculative_draft: draft,
                    est_weights_gb: Number(calc.gb.toFixed(1)),
                  },
                  null,
                  2,
                )}
              </pre>
            </div>
          </div>
          <div className="bars" style={{ marginTop: 48 }}>
            {LADDER.map((b) => {
              const q = qualityRetention(b, true);
              return (
                <div className="bar-row" key={b}>
                  <span className="nm">{b} BPW</span>
                  <div className="bar-track">
                    <i style={{ width: `${q}%` }} />
                  </div>
                  <span className="vl">{q.toFixed(0)}%</span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <Reveal>
            <h2>Decoded ahead of time.</h2>
            <p className="lede" style={{ marginTop: 16 }}>
              A small draft model proposes tokens. The target verifies the whole window in one pass.
              Restored MTP heads and DSpark / DFlash2 drafts ship beside the weights.
            </p>
          </Reveal>
          <div className="panel" style={{ marginTop: 28 }}>
            <p className="muted">Draft</p>
            <p>{words.join(" ")}</p>
            <p className="muted" style={{ marginTop: 16 }}>
              Verify, then output
            </p>
            <p>{words.map((w) => `${w}`).join(" ")}</p>
            <div className="row">
              <button className="btn btn-primary" onClick={() => setPlaying((p) => !p)}>
                {playing ? "Pause" : "Play"}
              </button>
              <select className="field" style={{ width: "auto" }} value={speed} onChange={(e) => setSpeed(Number(e.target.value))}>
                <option value={1}>1x</option>
                <option value={1.6}>1.6x</option>
                <option value={2.4}>2.4x</option>
              </select>
              <p className="muted">
                accepted {accepted}, redraws {redraws}, illustrative loop
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap split">
          <Reveal>
            <h2>Heretic, with the recipe attached.</h2>
            <p className="lede" style={{ marginTop: 16 }}>
              Decensored releases ship configs, JSONL and SHA-256 sums so results rebuild byte for
              byte. Heretic is p-e-w's project. Solstice-Labs maintains the Icarus fork.
            </p>
            <div className="row">
              <a className="btn btn-ghost" href="https://heretic-project.org/" target="_blank" rel="noopener noreferrer">
                Heretic upstream
              </a>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="list-plain">
              {[
                ["Baseline capture", "Original weights hashed and archived before any edit."],
                ["Direction isolation", "Refusal directions identified per layer with published probe sets."],
                ["Abliteration pass", "Orthogonalized edits, delta-isolated, never a full retrain."],
                ["Verification", "Capability evals re-run. Regressions documented."],
                ["Seal and publish", "Configs, data and checksums shipped beside the weights."],
              ].map(([t, b]) => (
                <div className="list-row" key={t}>
                  <div>
                    <h3>{t}</h3>
                    <p className="muted">{b}</p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="wrap split even">
          <Reveal>
            <p className="muted">Genomics, 14.8B</p>
            <h3>Carbon-X Unlocked</h3>
            <p className="prose" style={{ marginTop: 12 }}>
              DNA language modeling and variant-effect prediction, unlocked with a fully reproducible
              Heretic recipe.
            </p>
            <a href={`${HF}/Carbon-X-Unlocked-Heretic`} target="_blank" rel="noopener noreferrer">
              View release
            </a>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="muted">Single-cell biology, Q8_0</p>
            <h3>C2S-Scale Gemma-2 27B</h3>
            <p className="prose" style={{ marginTop: 12 }}>
              Cell2Sentence: single-cell transcriptomics expressed as language, quantized at Q8_0 to
              preserve numeric fidelity.
            </p>
            <a href={`${HF}/C2S-Scale-Gemma-2-27B-Q8_0-GGUF`} target="_blank" rel="noopener noreferrer">
              View release
            </a>
          </Reveal>
        </div>
      </section>
    </>
  );
}
