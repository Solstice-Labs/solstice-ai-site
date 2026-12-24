import { useMemo, useState } from "react";
import { Reveal } from "../components/Reveal";
import { LOGS, ROADMAP } from "../data/content";

const KINDS = ["all", "release", "data", "protocol", "research"] as const;

export function LogPage() {
  const [kind, setKind] = useState<(typeof KINDS)[number]>("all");
  const [shown, setShown] = useState(6);
  const [open, setOpen] = useState<string | null>(null);

  const list = useMemo(() => LOGS.filter((e) => kind === "all" || e.k === kind), [kind]);
  const vis = list.slice(0, shown);

  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <Reveal>
            <h1>The log.</h1>
            <p className="lede" style={{ marginTop: 18 }}>
              Every drop, dated and described. Releases, corpora, protocol revisions and research notes.
            </p>
          </Reveal>
        </div>
      </section>
      <section className="section" style={{ paddingTop: 12 }}>
        <div className="wrap">
          <div className="toolbar">
            {KINDS.map((k) => (
              <button
                key={k}
                className={`chip ${kind === k ? "active" : ""}`}
                onClick={() => {
                  setKind(k);
                  setShown(6);
                }}
              >
                {k === "all" ? "All entries" : k}
              </button>
            ))}
          </div>
          <p className="muted">
            {vis.length} of {list.length} entries
          </p>
          <div className="list-plain">
            {vis.map((e) => (
              <div className="list-row" key={e.t}>
                <div>
                  <p className="muted">
                    {e.d}, {e.k}
                  </p>
                  <button onClick={() => setOpen(open === e.t ? null : e.t)} style={{ textAlign: "left" }}>
                    <h3>{e.t}</h3>
                  </button>
                  {open === e.t && (
                    <div style={{ marginTop: 12 }}>
                      <p className="prose">{e.b}</p>
                      <ul>
                        {e.l.map((line) => (
                          <li key={line} className="muted">
                            {line}
                          </li>
                        ))}
                      </ul>
                      <a href={e.h} target="_blank" rel="noopener noreferrer">
                        Open release
                      </a>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
          {vis.length < list.length && (
            <div className="row">
              <button className="btn btn-ghost" onClick={() => setShown((n) => n + 6)}>
                Load earlier entries
              </button>
            </div>
          )}
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <h2>The roadmap.</h2>
          <div className="list-plain" style={{ marginTop: 28 }}>
            {ROADMAP.map((item) => (
              <div className="list-row" key={item.title}>
                <div>
                  <p className="muted">
                    {item.when}, {item.state}
                  </p>
                  <h3>{item.title}</h3>
                  <p className="muted">{item.body}</p>
                </div>
              </div>
            ))}
          </div>
          <p className="note">
            Roadmap published at <a href="https://solsticeai.ml">solsticeai.ml</a>. Dates are targets,
            not commitments.
          </p>
        </div>
      </section>
    </>
  );
}
