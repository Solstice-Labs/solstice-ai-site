import { useMemo, useState } from "react";
import { Reveal } from "../components/Reveal";
import { HF, MODELS } from "../data/content";
import type { CatalogModel } from "../data/types";
import { findLive, useLeaderboard } from "../lib/useLeaderboard";

const FILTERS = ["all", "gguf", "mlx", "fp4", "science", "protocol"] as const;

export function ModelsPage() {
  const { models: live } = useLeaderboard();
  const [q, setQ] = useState("");
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("all");
  const [sort, setSort] = useState("dl");
  const [sel, setSel] = useState<string[]>([]);
  const [compare, setCompare] = useState(false);

  const catalog = useMemo(() => {
    return MODELS.map((m) => {
      const hit = findLive(live, m.h.split("/").pop() || m.id);
      return hit ? { ...m, dl: hit.alltime, lk: hit.likes, dt: String(hit.alltime) } : m;
    });
  }, [live]);

  const list = useMemo(() => {
    const query = q.toLowerCase();
    const next = catalog.filter((m) => {
      const okF = filter === "all" || m.t.includes(filter);
      const okQ = !query || `${m.n} ${m.d} ${m.f} ${m.fm.join(" ")}`.toLowerCase().includes(query);
      return okF && okQ;
    });
    next.sort((a, b) => {
      if (sort === "likes") return b.lk - a.lk;
      if (sort === "name") return a.n.localeCompare(b.n);
      if (sort === "new") return a.dt2 < b.dt2 ? 1 : -1;
      return b.dl - a.dl;
    });
    return next;
  }, [catalog, filter, q, sort]);

  const picked = sel
    .map((id) => catalog.find((m) => m.id === id))
    .filter((m): m is CatalogModel => Boolean(m));

  function toggle(id: string) {
    setCompare(false);
    setSel((cur) => {
      if (cur.includes(id)) return cur.filter((x) => x !== id);
      const next = [...cur, id];
      return next.length > 3 ? next.slice(1) : next;
    });
  }

  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <Reveal>
            <h1>The catalog.</h1>
            <p className="lede" style={{ marginTop: 18 }}>
              Search, filter and compare featured releases, or browse the full org on Hugging Face.
            </p>
          </Reveal>
        </div>
      </section>
      <section className="section" style={{ paddingTop: 24 }}>
        <div className="wrap">
          <div className="toolbar">
            <input
              className="search"
              type="search"
              placeholder="Search releases, families, formats"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              aria-label="Search releases"
            />
            {FILTERS.map((f) => (
              <button
                key={f}
                className={`chip ${filter === f ? "active" : ""}`}
                onClick={() => setFilter(f)}
              >
                {f === "all" ? "All" : f.toUpperCase()}
              </button>
            ))}
            <select className="field" value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort releases" style={{ width: "auto" }}>
              <option value="dl">Downloads</option>
              <option value="likes">Likes</option>
              <option value="name">A to Z</option>
              <option value="new">Newest</option>
            </select>
          </div>
          <p className="muted">{list.length} shown</p>
          {list.length === 0 ? (
            <div className="empty">
              <h3>Nothing matches.</h3>
              <p>No releases match that search and filter.</p>
              <button
                className="btn btn-ghost"
                onClick={() => {
                  setQ("");
                  setFilter("all");
                }}
              >
                Clear filters
              </button>
            </div>
          ) : (
            <div className="list-plain">
              {list.map((m) => (
                <div className="list-row" key={m.id}>
                  <div>
                    <label style={{ display: "flex", gap: 10, alignItems: "center", color: "var(--ink-3)", fontSize: 13 }}>
                      <input
                        type="checkbox"
                        checked={sel.includes(m.id)}
                        onChange={() => toggle(m.id)}
                      />
                      Compare
                    </label>
                    <a href={m.h} target="_blank" rel="noopener noreferrer">
                      <h3 style={{ marginTop: 8 }}>{m.n}</h3>
                    </a>
                    <p className="muted">{m.d}</p>
                    <div className="meta-stack">
                      <span>
                        {m.f}
                        {m.p ? ` ${m.p}B` : ""}
                      </span>
                      <span>{m.fm.join(", ")}</span>
                      <span>{m.dl.toLocaleString("en-US")} downloads</span>
                      <span>{m.lk} likes</span>
                    </div>
                  </div>
                  <a className="btn btn-ghost" href={m.h} target="_blank" rel="noopener noreferrer">
                    Open
                  </a>
                </div>
              ))}
            </div>
          )}
          {sel.length > 0 && (
            <div className="row">
              <button className="btn btn-primary" disabled={sel.length < 2} onClick={() => setCompare(true)}>
                Compare {sel.length}
              </button>
              <button
                className="btn btn-ghost"
                onClick={() => {
                  setSel([]);
                  setCompare(false);
                }}
              >
                Clear
              </button>
            </div>
          )}
          {compare && picked.length >= 2 && (
            <div className="table-wrap" style={{ marginTop: 28 }}>
              <table>
                <thead>
                  <tr>
                    <th>Field</th>
                    {picked.map((m) => (
                      <th key={m.id}>{m.n}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {(
                    [
                      ["Family", (m: CatalogModel) => m.f],
                      ["Parameters", (m: CatalogModel) => (m.p ? `${m.p}B` : "None")],
                      ["Formats", (m: CatalogModel) => m.fm.join(", ")],
                      ["Downloads", (m: CatalogModel) => m.dl.toLocaleString("en-US")],
                      ["Likes", (m: CatalogModel) => String(m.lk)],
                      ["Released", (m: CatalogModel) => m.dt2],
                      ["Vision", (m: CatalogModel) => (m.v ? "Yes" : "No")],
                      ["Draft model", (m: CatalogModel) => (m.dr ? "Included" : "None")],
                      ["Best for", (m: CatalogModel) => m.b],
                    ] as const
                  ).map(([label, fn]) => (
                    <tr key={label}>
                      <td>{label}</td>
                      {picked.map((m) => (
                        <td key={m.id}>{fn(m)}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          <div className="row">
            <a className="btn btn-primary" href={HF} target="_blank" rel="noopener noreferrer">
              Browse the org on Hugging Face
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
