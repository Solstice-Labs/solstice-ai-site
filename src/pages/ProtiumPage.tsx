import { useEffect, useMemo, useState } from "react";
import { Reveal } from "../components/Reveal";
import { HF, TIERS } from "../data/content";

const PROBLEMS = {
  lookup: {
    a: "capital_of(Australia)",
    s: ["resolve entity to Australia", "retrieve canonical fact"],
    o: "Canberra.",
    b: 3,
  },
  audit: {
    a: "no_external_call_before_state_update(fn)",
    s: [
      "map call graph of withdraw()",
      "locate external call at L14",
      "check ordering: balance updated after call",
      "construct reentrancy interleaving",
      "verify: checks-effects-interactions violated",
      "derive repair: move state update before call",
    ],
    o: "Reentrancy at L14. Apply checks-effects-interactions and update balance before the external call.",
    b: 9,
  },
  proof: {
    a: "closed_form(F(n)) verified for n<=30",
    s: [
      "anchor recurrence F(n)=F(n-1)+F(n-2)",
      "solve characteristic x^2=x+1",
      "roots phi=(1+sqrt5)/2, psi=(1-sqrt5)/2",
      "fit base cases F(0)=0, F(1)=1",
      "derive F(n)=(phi^n - psi^n)/sqrt5",
      "numeric check n=0..30: exact match",
    ],
    o: "F(n) = (phi^n - psi^n)/sqrt5, phi=(1+sqrt5)/2. Verified against 30 base terms.",
    b: 11,
  },
} as const;

export function ProtiumPage() {
  const [tier, setTier] = useState(10);
  const [problem, setProblem] = useState<keyof typeof PROBLEMS>("audit");
  const [speed, setSpeed] = useState(2);
  const [running, setRunning] = useState(false);
  const [lines, setLines] = useState<string[]>([
    "Press run. The anchor locks at token one. The gate closes when it is verified.",
  ]);
  const current = TIERS[tier];

  const plan = useMemo(() => {
    const pr = PROBLEMS[problem];
    let n: number = pr.s.length;
    if (tier === 10) n = pr.s.length;
    else if (tier === 0) n = 0;
    else n = Math.max(1, Math.min(pr.s.length, Math.round((pr.s.length * Math.min(tier, 9)) / 9)));
    const out = [`[anchor] target := ${pr.a}, locked at token 1`];
    for (let i = 0; i < n; i++) out.push(`deduce ${i + 1}: ${pr.s[i]}`);
    if (n < pr.s.length && tier > 0 && tier < 10) out.push("tier ceiling reached, emitting best verified state");
    out.push("[gate] anchor satisfied, early exit");
    out.push(pr.o);
    return { lines: out, budget: Math.max(pr.b, Math.min(tier, 10) + 2), used: n + 1 };
  }, [problem, tier]);

  useEffect(() => {
    if (!running) return;
    setLines([]);
    let i = 0;
    const id = window.setInterval(() => {
      setLines((cur) => [...cur, plan.lines[i]]);
      i += 1;
      if (i >= plan.lines.length) {
        window.clearInterval(id);
        setRunning(false);
      }
    }, Math.max(40, 180 / speed));
    return () => window.clearInterval(id);
  }, [running, plan, speed]);

  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <Reveal>
            <h1>Think as hard as the problem deserves.</h1>
            <p className="lede" style={{ marginTop: 18 }}>
              Protium-1.0 is an objective-gated cognitive architecture for open-weight models. Fourteen
              templates cover seven families.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="wrap split">
          <Reveal>
            <h2>No loops. No filler.</h2>
            <div className="list-plain" style={{ marginTop: 28 }}>
              {[
                ["Token-1 target anchoring", "Termination criteria lock before the first deductive step."],
                ["Forward-only deduction", "No rhetorical hesitation in the attention cache."],
                ["Objective-gated early exit", "Deliberation ends the moment the anchor is verified."],
                ["Delta-isolated repair", "Contradictions fix only the broken parameter."],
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
          <Reveal delay={0.08}>
            <div className="tier-grid" role="group" aria-label="Cognitive spectrum">
              {TIERS.slice(0, 11).map((t, i) => (
                <button key={t.tag} className={`tier ${tier === i ? "active" : ""}`} onClick={() => setTier(i)}>
                  L{i}
                </button>
              ))}
            </div>
            <div className="row">
              <button className={`chip ${tier === 11 ? "active" : ""}`} onClick={() => setTier(11)}>
                Swarm, 20 perspectives
              </button>
              <button className={`chip ${tier === 12 ? "active" : ""}`} onClick={() => setTier(12)}>
                Council, adversarial panel
              </button>
            </div>
            <div className="panel" style={{ marginTop: 22 }}>
              <p className="muted">{current.tag}</p>
              <h3 style={{ marginTop: 8 }}>{current.name}</h3>
              <p className="muted">{current.arch}</p>
              <p className="prose" style={{ marginTop: 12 }}>
                {current.work}
              </p>
            </div>
            <p className="note">L6 is the namesake tier. Default is L10 Proteus.</p>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <Reveal>
            <h2>Watch the gate close.</h2>
            <p className="lede" style={{ marginTop: 16 }}>
              A faithful illustration of the protocol. Pick a tier and a problem, run the trace, and
              watch deliberation stop at the verification gate.
            </p>
          </Reveal>
          <div className="toolbar">
            <label className="field-label">
              Tier
              <select className="field" value={Math.min(tier, 10)} onChange={(e) => setTier(Number(e.target.value))}>
                {TIERS.slice(0, 11).map((t, i) => (
                  <option key={t.tag} value={i}>
                    L{i} {t.name}
                  </option>
                ))}
              </select>
            </label>
            <label className="field-label">
              Problem
              <select className="field" value={problem} onChange={(e) => setProblem(e.target.value as keyof typeof PROBLEMS)}>
                <option value="lookup">Lookup, capital of Australia</option>
                <option value="audit">Audit, reentrancy check</option>
                <option value="proof">Proof, Fibonacci closed form</option>
              </select>
            </label>
            <label className="field-label">
              Speed
              <select className="field" value={speed} onChange={(e) => setSpeed(Number(e.target.value))}>
                <option value={1}>1x</option>
                <option value={2}>2x</option>
                <option value={4}>4x</option>
              </select>
            </label>
            <button className="btn btn-primary" onClick={() => setRunning(true)} disabled={running}>
              Run
            </button>
            <button
              className="btn btn-ghost"
              onClick={() => {
                setRunning(false);
                setLines(["Press run. The anchor locks at token one. The gate closes when it is verified."]);
              }}
            >
              Reset
            </button>
          </div>
          <div className="console">
            <div className="console-head">
              <span>Protium objective gate</span>
              <button
                className="chip"
                onClick={() => navigator.clipboard.writeText(lines.join("\n"))}
              >
                Copy trace
              </button>
            </div>
            <div className="console-body">{lines.join("\n")}</div>
            <div className="console-foot">
              <span>exit at step {plan.used}</span>
              <span>budget {plan.budget}</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap split">
          <Reveal>
            <h2>Drop-in templates.</h2>
            <p className="lede" style={{ marginTop: 16 }}>
              Inline tags for prompt steering, kwargs for API steering. Fourteen Jinja templates cover
              Qwen, DeepSeek, Llama-3, Mistral, Gemma and GLM.
            </p>
            <div className="row">
              <a className="btn btn-primary" href={`${HF}/Protium-1.0`} target="_blank" rel="noopener noreferrer">
                Get Protium-1.0
              </a>
            </div>
            <div className="table-wrap" style={{ marginTop: 28 }}>
              <table>
                <thead>
                  <tr>
                    <th>Surface</th>
                    <th>Form</th>
                    <th>Effect</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>[L0] to [L10]</td>
                    <td>inline tag</td>
                    <td>sets tier for this turn</td>
                  </tr>
                  <tr>
                    <td>{"{REASON:iN}"}</td>
                    <td>inline tag</td>
                    <td>silent rigor, N internal steps</td>
                  </tr>
                  <tr>
                    <td>[regular]</td>
                    <td>inline tag</td>
                    <td>suppress deliberation entirely</td>
                  </tr>
                  <tr>
                    <td>reasoning_effort</td>
                    <td>API kwarg</td>
                    <td>proteus is the adaptive default</td>
                  </tr>
                  <tr>
                    <td>[SWARM]</td>
                    <td>mode tag</td>
                    <td>20-perspective divergence</td>
                  </tr>
                  <tr>
                    <td>[COUNCIL]</td>
                    <td>mode tag</td>
                    <td>adversarial verification panel</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="console">
              <div className="console-head">Protium steering</div>
              <pre>{`# Prompt steering
[L10] Derive the closed form of the Fibonacci sequence.
{REASON:i8} Audit this contract for reentrancy.
[regular] gm

# API steering
response = client.chat.completions.create(
    model="deepseek-v4.1-flash-protium",
    reasoning_effort="proteus",
    messages=[{"role": "user", "content": "..."}],
)`}</pre>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
