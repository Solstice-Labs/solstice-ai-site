import { useMemo, useState } from "react";
import { Reveal } from "../components/Reveal";
import { MODELS } from "../data/content";
import { clamp } from "../lib/format";
import { KVLABEL, kvAt, type KvMode } from "../lib/kv";

const BEFMT: Record<string, string[]> = {
  llama: ["GGUF"],
  ollama: ["GGUF"],
  mlx: ["MLX"],
  vllm: ["NVFP4", "MXFP4", "AWQ", "GGUF"],
  sglang: ["NVFP4", "MXFP4", "AWQ"],
  anvil: ["GGUF"],
};

export function SystemsPage() {
  const [dev, setDev] = useState("mac");
  const [mem, setMem] = useState(64);
  const [backend, setBackend] = useState("mlx");
  const [ctx, setCtx] = useState(32);
  const [kv, setKv] = useState<KvMode>("turbo3");
  const [reserve, setReserve] = useState(22);
  const [priority, setPriority] = useState("balanced");
  const [draft, setDraft] = useState(true);
  const [vision, setVision] = useState(false);

  const calc = useMemo(() => {
    const usable = mem * (1 - reserve / 100);
    const kvGb = kvAt(ctx, kv);
    const wb = Math.max(usable - kvGb, 0.5);
    const bpw =
      priority === "quality" ? (wb > 60 ? 6 : wb > 26 ? 5 : 4.5) : priority === "speed" ? (wb > 40 ? 4 : 3) : wb > 60 ? 5 : wb > 26 ? 4.5 : 4;
    const fmts = BEFMT[backend] || ["GGUF"];
    const maxP = (wb * 8) / bpw;
    const pool = MODELS.filter((m) => {
      if (m.p === 0) return false;
      if (!m.fm.some((f) => fmts.includes(f))) return false;
      if (draft && !m.dr) return false;
      if (vision && !m.v) return false;
      return true;
    })
      .map((m) => {
        const need = (m.p * bpw) / 8 * 1.06 + (m.dr ? m.p * 0.012 + 1.2 : 0);
        return { m, need, fits: need <= wb * 0.85, tight: need <= wb };
      })
      .sort((a, b) => {
        const ra = a.fits ? 2 : a.tight ? 1 : 0;
        const rb = b.fits ? 2 : b.tight ? 1 : 0;
        if (ra !== rb) return rb - ra;
        return b.m.p - a.m.p;
      })
      .slice(0, 5);
    return { usable, kvGb, wb, bpw, maxP, pool };
  }, [mem, reserve, ctx, kv, priority, backend, draft, vision]);

  function applyDevice(next: string) {
    setDev(next);
    if (next === "mac") {
      setBackend("mlx");
      setMem(64);
    } else if (next === "gpu") {
      setBackend("vllm");
      setMem(24);
    } else if (next === "rack") {
      setBackend("sglang");
      setMem(192);
    } else if (next === "edge") {
      setBackend("anvil");
      setMem(8);
    } else {
      setBackend("llama");
      setMem(16);
    }
  }

  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <Reveal>
            <h1>Fit it to your silicon.</h1>
            <p className="lede" style={{ marginTop: 18 }}>
              Tell the fitter what you have. It computes a usable memory budget, subtracts published
              checkpoint sizes and a KV allowance, and returns releases that will load.
            </p>
          </Reveal>
        </div>
      </section>
      <section className="section">
        <div className="wrap lab">
          <div className="panel controls">
            <label className="field-label">
              Class
              <select className="field" value={dev} onChange={(e) => applyDevice(e.target.value)}>
                <option value="mac">Apple Silicon, unified</option>
                <option value="gpu">NVIDIA workstation</option>
                <option value="rack">Multi-GPU server</option>
                <option value="laptop">CPU laptop</option>
                <option value="edge">Jetson edge</option>
              </select>
            </label>
            <label className="field-label">
              Memory {mem} GB
              <input type="range" min={8} max={512} step={8} value={mem} onChange={(e) => setMem(Number(e.target.value))} />
            </label>
            <label className="field-label">
              Backend
              <select className="field" value={backend} onChange={(e) => setBackend(e.target.value)}>
                <option value="llama">llama.cpp</option>
                <option value="mlx">MLX</option>
                <option value="vllm">vLLM</option>
                <option value="sglang">SGLang</option>
                <option value="ollama">Ollama</option>
                <option value="anvil">Anvil</option>
              </select>
            </label>
            <label className="field-label">
              Context needed
              <select className="field" value={ctx} onChange={(e) => setCtx(Number(e.target.value))}>
                <option value={4}>4K chat</option>
                <option value={32}>32K documents</option>
                <option value={262}>262K repositories</option>
                <option value={1000}>1M whole corpus</option>
              </select>
            </label>
            <label className="field-label">
              KV precision
              <select className="field" value={kv} onChange={(e) => setKv(e.target.value as KvMode)}>
                <option value="fp8">FP8</option>
                <option value="turbo3">TurboQuant 3-bit</option>
                <option value="turbo2">TurboQuant 2-bit</option>
              </select>
            </label>
            <label className="field-label">
              System reserve {reserve}%
              <input type="range" min={8} max={45} value={reserve} onChange={(e) => setReserve(Number(e.target.value))} />
            </label>
            <label className="field-label">
              Priority
              <select className="field" value={priority} onChange={(e) => setPriority(e.target.value)}>
                <option value="quality">Maximum quality</option>
                <option value="balanced">Balanced</option>
                <option value="speed">Maximum speed</option>
              </select>
            </label>
            <label>
              <input type="checkbox" checked={draft} onChange={(e) => setDraft(e.target.checked)} /> Require speculative draft
            </label>
            <label>
              <input type="checkbox" checked={vision} onChange={(e) => setVision(e.target.checked)} /> Require vision input
            </label>
          </div>
          <div className="stack">
            <div className="panel">
              <p className="muted">Computed budget</p>
              <div className="stat-line" style={{ marginTop: 16 }}>
                <div>
                  <span>Usable memory</span>
                  <b>{calc.usable.toFixed(1)}</b>
                </div>
                <div>
                  <span>KV allowance</span>
                  <b>{calc.kvGb.toFixed(1)}</b>
                </div>
                <div>
                  <span>Weight budget</span>
                  <b>{calc.wb.toFixed(1)}</b>
                </div>
                <div>
                  <span>Suggested rung</span>
                  <b>{calc.bpw.toFixed(1)}</b>
                </div>
              </div>
              <div className="bar-track" style={{ marginTop: 24, height: 16 }}>
                <i style={{ width: `${clamp((calc.wb / mem) * 100, 2, 100)}%` }} />
              </div>
              <p className="note">
                {backend}, {ctx >= 1000 ? "1M" : `${ctx}K`} horizon, {KVLABEL[kv]} cache. At {calc.bpw.toFixed(1)} bpw
                this machine hosts roughly {calc.maxP.toFixed(0)}B resident parameters.
              </p>
            </div>
            <div className="panel">
              <p className="muted">Recommended releases</p>
              {calc.pool.length === 0 ? (
                <p className="note">No release matches every constraint. Relax draft or vision, or switch backend.</p>
              ) : (
                <div className="list-plain">
                  {calc.pool.map((x) => (
                    <a className="list-row" key={x.m.id} href={x.m.h} target="_blank" rel="noopener noreferrer">
                      <div>
                        <h3>{x.m.n}</h3>
                        <p className="muted">
                          {x.m.p}B, {x.m.fm.join(", ")}, needs about {x.need.toFixed(1)} GB
                        </p>
                      </div>
                      <span className={x.fits ? "fit-ok" : x.tight ? "fit-tight" : "fit-over"}>
                        {x.fits ? "Fits" : x.tight ? "Tight" : "Over"}
                      </span>
                    </a>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <h2>Format and backend.</h2>
          <div className="table-wrap" style={{ marginTop: 28 }}>
            <table>
              <thead>
                <tr>
                  <th>Format</th>
                  <th>llama.cpp</th>
                  <th>Ollama</th>
                  <th>MLX</th>
                  <th>vLLM</th>
                  <th>SGLang</th>
                  <th>Anvil</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>GGUF UD/IQ</td>
                  <td>Native</td>
                  <td>Native</td>
                  <td>No</td>
                  <td>Partial</td>
                  <td>Partial</td>
                  <td>Native</td>
                </tr>
                <tr>
                  <td>MLX oQ</td>
                  <td>No</td>
                  <td>No</td>
                  <td>Native</td>
                  <td>No</td>
                  <td>No</td>
                  <td>No</td>
                </tr>
                <tr>
                  <td>NVFP4 W4A16</td>
                  <td>No</td>
                  <td>No</td>
                  <td>No</td>
                  <td>Native</td>
                  <td>Native</td>
                  <td>Partial</td>
                </tr>
                <tr>
                  <td>MXFP4 OCP</td>
                  <td>Partial</td>
                  <td>Partial</td>
                  <td>No</td>
                  <td>Native</td>
                  <td>Native</td>
                  <td>Partial</td>
                </tr>
                <tr>
                  <td>AWQ W4A16</td>
                  <td>No</td>
                  <td>No</td>
                  <td>No</td>
                  <td>Native</td>
                  <td>Native</td>
                  <td>No</td>
                </tr>
                <tr>
                  <td>MTP / DSpark drafts</td>
                  <td>Native</td>
                  <td>Partial</td>
                  <td>Native</td>
                  <td>Native</td>
                  <td>Native</td>
                  <td>Native</td>
                </tr>
                <tr>
                  <td>TurboQuant KV</td>
                  <td>No</td>
                  <td>No</td>
                  <td>Partial</td>
                  <td>No</td>
                  <td>No</td>
                  <td>Native</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="note">
            Estimates use a conservative reserve and a KV allowance scaled from published 1M-token
            reference points. Always confirm against the release card.
          </p>
        </div>
      </section>
    </>
  );
}
