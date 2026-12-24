import { useMemo, useState } from "react";
import { Reveal } from "../components/Reveal";
import { CKPT } from "../data/content";
import { clamp } from "../lib/format";
import { CTXS, KVLABEL, kvAt, type KvMode } from "../lib/kv";

const MODES: KvMode[] = ["fp16", "fp8", "turbo4", "turbo3", "turbo2", "headline"];

export function AnvilPage() {
  const [ctxI, setCtxI] = useState(4);
  const [mode, setMode] = useState<KvMode>("turbo3");
  const [mem, setMem] = useState(64);
  const [ck, setCk] = useState(3);
  const [res, setRes] = useState(15);
  const [batch, setBatch] = useState(1);
  const [mtp, setMtp] = useState(true);

  const calc = useMemo(() => {
    const ctxK = CTXS[ctxI];
    const weights = CKPT[ck][1] + (mtp ? 1.4 : 0);
    const kv = kvAt(ctxK, mode) * batch;
    const usable = mem * (1 - res / 100);
    const head = usable - weights - kv;
    return { ctxK, weights, kv, usable, head };
  }, [ctxI, mode, mem, ck, res, batch, mtp]);

  const ctxLabel = calc.ctxK >= 1000 ? "1M" : `${calc.ctxK}K`;

  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <Reveal>
            <h1>Forge anything.</h1>
            <p className="lede" style={{ marginTop: 18 }}>
              Anvil is a terminal-first local AI engine. One binary, zero runtime dependencies, no
              background daemon. Version 0.8.6, C++, MIT.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="wrap split">
          <Reveal>
            <h2>Two commands. No daemon.</h2>
            <p className="lede" style={{ marginTop: 16 }}>
              Anvil auto-detects CPU, GPU and RAM, pulls GGUF from Ollama and Hugging Face, and
              remembers per-model profiles. Zero telemetry.
            </p>
            <div className="row">
              <a className="btn btn-primary" href="https://github.com/Solstice-Labs/anvil" target="_blank" rel="noopener noreferrer">
                Anvil source
              </a>
              <a className="btn btn-ghost" href="https://arxiv.org/abs/2504.19874" target="_blank" rel="noopener noreferrer">
                TurboQuant paper
              </a>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="console">
              <div className="console-head">Anvil quickstart</div>
              <pre>{`# Install
curl -fsSL https://anvil-llm.github.io/anvil/install.sh | sh

# Run a local model
anvil run model.gguf

# Pull and run from Ollama
anvil pull ollama:llama3.2:3b
anvil run llama3.2:3b

# TurboQuant + MTP
anvil run model.gguf --ctx 128000 --type-k turbo4 --type-v turbo3 --mtp`}</pre>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <Reveal>
            <h2>Break the memory wall.</h2>
            <p className="lede" style={{ marginTop: 16 }}>
              Steer the cache budget live. Reference points are the published 1M-token figures.
              Turbo ratios measured in the Anvil repository: 4-bit 3.8x, 3-bit 4.3x, 2-bit 6.4x.
            </p>
          </Reveal>
          <div className="lab" style={{ marginTop: 36 }}>
            <div className="panel controls">
              <label className="field-label">
                Context window {ctxLabel}
                <input type="range" min={0} max={6} value={ctxI} onChange={(e) => setCtxI(Number(e.target.value))} />
              </label>
              <label className="field-label">
                KV precision
                <select className="field" value={mode} onChange={(e) => setMode(e.target.value as KvMode)}>
                  {MODES.map((m) => (
                    <option key={m} value={m}>
                      {KVLABEL[m]}
                    </option>
                  ))}
                </select>
              </label>
              <label className="field-label">
                Device memory {mem} GB
                <input type="range" min={8} max={256} step={8} value={mem} onChange={(e) => setMem(Number(e.target.value))} />
              </label>
              <label className="field-label">
                Checkpoint
                <select className="field" value={ck} onChange={(e) => setCk(Number(e.target.value))}>
                  {CKPT.map((c, i) => (
                    <option key={c[0]} value={i}>
                      {c[0]}, {c[1]} GB
                    </option>
                  ))}
                </select>
              </label>
              <label className="field-label">
                System reserve {res}%
                <input type="range" min={5} max={40} value={res} onChange={(e) => setRes(Number(e.target.value))} />
              </label>
              <label className="field-label">
                Batch concurrency {batch}x
                <input type="range" min={1} max={8} value={batch} onChange={(e) => setBatch(Number(e.target.value))} />
              </label>
              <label className="field-label" style={{ gridTemplateColumns: "auto 1fr", alignItems: "center" }}>
                <input type="checkbox" checked={mtp} onChange={(e) => setMtp(e.target.checked)} />
                MTP speculative heads
              </label>
              <div className="row" style={{ marginTop: 0 }}>
                <button
                  className="btn btn-ghost"
                  onClick={() => {
                    setCtxI(4);
                    setMode("turbo3");
                    setMem(64);
                    setCk(3);
                    setRes(15);
                    setBatch(1);
                    setMtp(true);
                  }}
                >
                  Reset
                </button>
                <button
                  className="btn btn-primary"
                  onClick={() =>
                    navigator.clipboard.writeText(
                      JSON.stringify(
                        {
                          checkpoint: CKPT[ck][0],
                          context: ctxLabel,
                          kv_mode: mode,
                          device_gb: mem,
                          reserve_pct: res,
                          batch,
                          mtp,
                          weights_gb: Number(calc.weights.toFixed(1)),
                          kv_gb: Number(calc.kv.toFixed(1)),
                          usable_gb: Number(calc.usable.toFixed(1)),
                          headroom_gb: Number(calc.head.toFixed(1)),
                          fits: calc.head >= 0,
                        },
                        null,
                        2,
                      ),
                    )
                  }
                >
                  Export plan
                </button>
              </div>
            </div>
            <div className="stack">
              <div className="panel">
                <p className="muted">Memory envelope</p>
                <div className="stat-line" style={{ marginTop: 18 }}>
                  <div>
                    <span>Usable</span>
                    <b>{calc.usable.toFixed(1)}</b>
                  </div>
                  <div>
                    <span>Weights</span>
                    <b>{calc.weights.toFixed(1)}</b>
                  </div>
                  <div>
                    <span>KV cache</span>
                    <b>{calc.kv.toFixed(1)}</b>
                  </div>
                  <div>
                    <span>Headroom</span>
                    <b className={calc.head >= 0 ? "fit-ok" : "fit-over"}>
                      {calc.head >= 0 ? "+" : ""}
                      {calc.head.toFixed(1)}
                    </b>
                  </div>
                </div>
                <div className="bar-track" style={{ marginTop: 28, height: 16 }}>
                  <i style={{ width: `${clamp(((calc.weights + calc.kv) / Math.max(mem, 1)) * 100, 1, 100)}%` }} />
                </div>
                <p className="note">
                  {CKPT[ck][0]} on {mem} GB at {ctxLabel} context, {KVLABEL[mode]} cache
                  {batch > 1 ? `, ${batch}x batch` : ""}.{" "}
                  {calc.head >= 0
                    ? `Fits with ${calc.head.toFixed(1)} GB of headroom.`
                    : `Over budget by ${Math.abs(calc.head).toFixed(1)} GB. Drop context, lower KV precision, reduce batch, or pick a smaller checkpoint.`}
                </p>
              </div>
              <div className="panel">
                <p className="muted">KV ladder at {ctxLabel} tokens</p>
                <div className="bars" style={{ marginTop: 18 }}>
                  {(["fp16", "fp8", "turbo4", "turbo3", "turbo2"] as KvMode[]).map((m) => {
                    const v = kvAt(calc.ctxK, m);
                    const max = kvAt(calc.ctxK, "fp16");
                    return (
                      <div className="bar-row" key={m}>
                        <span className="nm">{KVLABEL[m]}</span>
                        <div className="bar-track">
                          <i style={{ width: `${(v / max) * 100}%` }} />
                        </div>
                        <span className="vl">{v.toFixed(1)} GB</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap split even">
          <Reveal>
            <p className="muted">Google Research</p>
            <h3>TurboQuant, QJL, PolarQuant</h3>
            <p className="prose" style={{ marginTop: 12 }}>
              Online vector quantization with near-optimal distortion. FWHT rotation plus a 1-bit QJL
              residual stage. Zandieh, Daliri, Hadian and Mirrokni, ICLR 2026.
            </p>
            <a href="https://arxiv.org/abs/2504.19874" target="_blank" rel="noopener noreferrer">
              arXiv:2504.19874
            </a>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="muted">Solstice-Labs</p>
            <h3>Anvil runtime</h3>
            <p className="prose" style={{ marginTop: 12 }}>
              Single-binary C++ engine, hardware auto-detection, resumable registry pulls, persistent
              per-model profiles, and fused Metal kernels in turboquant-mlx.
            </p>
            <a href="https://github.com/Solstice-Labs/anvil" target="_blank" rel="noopener noreferrer">
              github.com/Solstice-Labs/anvil
            </a>
          </Reveal>
        </div>
      </section>
    </>
  );
}
