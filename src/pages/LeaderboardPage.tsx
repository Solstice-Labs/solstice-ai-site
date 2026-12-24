import { useMemo, useState } from "react";
import { Reveal } from "../components/Reveal";
import { HF } from "../data/content";
import { fmtK, fmtNum } from "../lib/format";
import { useLeaderboard } from "../lib/useLeaderboard";

const FILTERS = ["all", "nvfp4", "gguf", "mlx", "fp8"] as const;

export function LeaderboardPage() {
  const { models, live, error, loading } = useLeaderboard();
  const [q, setQ] = useState("");
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("all");
  const [sort, setSort] = useState("alltime");

  const totals = useMemo(() => {
    let all = 0;
    let month = 0;
    let top = 0;
    for (const m of models) {
      all += m.alltime || 0;
      month += m.month || 0;
      if ((m.alltime || 0) > top) top = m.alltime;
    }
    return { all, month, top, count: models.length };
  }, [models]);

  const list = useMemo(() => {
    const query = q.toLowerCase();
    const next = models.filter((m) => {
      const okF = filter === "all" || m.fmt.toLowerCase() === filter;
      const okQ = !query || `${m.name} ${m.id} ${m.fmt}`.toLowerCase().includes(query);
      return okF && okQ;
    });
    next.sort((a, b) => {
      if (sort === "month") return (b.month || 0) - (a.month || 0);
      if (sort === "likes") return (b.likes || 0) - (a.likes || 0);
      if (sort === "name") return a.name.localeCompare(b.name);
      if (sort === "new") return (b.mod || "").localeCompare(a.mod || "");
      return (b.alltime || 0) - (a.alltime || 0);
    });
    return next;
  }, [models, q, filter, sort]);

  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <Reveal>
            <h1>Model leaderboard.</h1>
            <p className="lede" style={{ marginTop: 18 }}>
              Live all-time downloads from the Hugging Face registry for Solstice-AI and SolsticeAI.
            </p>
          </Reveal>
        </div>
      </section>
      <section className="section" style={{ paddingTop: 12 }}>
        <div className="wrap">
          <div className="metric-grid">
            <div className="metric">
              <div className="num">{fmtNum(totals.all, true)}</div>
              <h3>All-time downloads</h3>
            </div>
            <div className="metric">
              <div className="num">{fmtNum(totals.month, true)}</div>
              <h3>30-day downloads</h3>
            </div>
            <div className="metric">
              <div className="num">{totals.count}</div>
              <h3>Published models</h3>
            </div>
          </div>
          <p className="note">
            {loading
              ? "Asking the Hub for live counts."
              : live
                ? `Live from Hugging Face. Flagship checkpoint at ${fmtK(totals.top)} downloads.`
                : error}
          </p>
          <div className="toolbar">
            <input
              className="search"
              type="search"
              placeholder="Search Qwen, DeepSeek, NVFP4, GGUF, MLX"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              aria-label="Search releases"
            />
            {FILTERS.map((f) => (
              <button key={f} className={`chip ${filter === f ? "active" : ""}`} onClick={() => setFilter(f)}>
                {f === "all" ? "All" : f.toUpperCase()}
              </button>
            ))}
            <select className="field" style={{ width: "auto" }} value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort releases">
              <option value="alltime">All-time downloads</option>
              <option value="month">30-day downloads</option>
              <option value="likes">Hub likes</option>
              <option value="name">Name</option>
              <option value="new">Recently updated</option>
            </select>
          </div>
          <p className="muted">
            Showing {list.length} of {models.length} published models
          </p>
          {list.length === 0 ? (
            <div className="empty">
              <h3>Nothing matches.</h3>
              <p>No published models match that search filter.</p>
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
              {list.map((m, i) => (
                <div className="list-row" key={m.id}>
                  <div>
                    <p className="muted">#{i + 1}</p>
                    <a href={m.url} target="_blank" rel="noopener noreferrer">
                      <h3>{m.name}</h3>
                    </a>
                    <div className="meta-stack">
                      <span>{m.fmt}</span>
                      {m.mod ? <span>Updated {m.mod}</span> : null}
                      <span>{m.id}</span>
                    </div>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <p>{fmtNum(m.alltime)} downloads</p>
                    <p className="muted">{m.likes} likes</p>
                  </div>
                </div>
              ))}
            </div>
          )}
          <div className="row">
            <a className="btn btn-primary" href={HF} target="_blank" rel="noopener noreferrer">
              Browse Hub org
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
