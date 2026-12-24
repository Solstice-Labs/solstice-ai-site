import { Reveal } from "../components/Reveal";
import { GITHUB, HF } from "../data/content";

const REPOS = [
  {
    name: "anvil",
    stars: "8 stars",
    href: "https://github.com/Solstice-Labs/anvil",
    body: "Single-binary local AI runtime. TurboQuant KV compression, MTP and NextN speculative decoding, hardware auto-detection, resumable registry pulls.",
    meta: "C++, MIT, v0.8.6",
  },
  {
    name: "Equinox",
    stars: "4 stars",
    href: GITHUB,
    body: "Self-improving agent harness for local LLMs. Profiler, adapter and failure capture feeding a self-distillation flywheel.",
    meta: "TypeScript, MIT",
  },
  {
    name: "turboquant-mlx",
    stars: "Kernels",
    href: GITHUB,
    body: "Fused Apple Metal kernels for FWHT-rotated KV cache compression on Apple Silicon. The Metal side of the Anvil stack.",
    meta: "Metal kernels",
  },
  {
    name: "Icarus",
    stars: "5,023 stars",
    href: GITHUB,
    body: "Fork of p-e-w/heretic. Fully automatic censorship removal for language models. Upstream credit and AGPL-3.0 terms carried through.",
    meta: "Python, AGPL-3.0, fork",
  },
];

const CREDITS = [
  {
    who: "Google Research",
    what: "TurboQuant, QJL, PolarQuant",
    body: "Near-optimal online vector quantization. Amir Zandieh, Majid Daliri, Majid Hadian, Vahab Mirrokni.",
    href: "https://arxiv.org/abs/2504.19874",
  },
  {
    who: "DavidAU, David Belton",
    what: "NEO imatrix, NEO-MAX, DI-MATRIX",
    body: "Themed importance-matrix calibration datasets. Also the Cold Fusion, Turbo Brilliance and NM-DAU lineages.",
    href: "https://huggingface.co/DavidAU",
  },
  {
    who: "p-e-w",
    what: "Heretic",
    body: "Fully automatic censorship removal for language models. Solstice-Labs maintains the Icarus fork.",
    href: "https://heretic-project.org/",
  },
  {
    who: "llama.cpp team",
    what: "imatrix tooling, GGUF",
    body: "The quantization toolchain, importance-matrix machinery and GGUF container behind every local release.",
    href: "https://github.com/ggml-org/llama.cpp",
  },
  {
    who: "60 upstream authors",
    what: "Project Solace sources",
    body: "AgentNativeResearchLab, OnepointfiveHz, usernamebetter, mgoin, Biomechanist, greghavens, AletheiaResearch, ansulev, r0b0tlab, sequelbox, thientrangngv, Manusagents and sixteen more.",
    href: "https://huggingface.co/datasets/Solstice-AI/Solace-1.0-Omni",
  },
  {
    who: "Solstice-AI and Solstice-Labs",
    what: "What is actually ours",
    body: "The audit and curation pipeline. Protium-1.0. Anvil and turboquant-mlx. Equinox. The checkpoint release operation across five hardware formats.",
    href: GITHUB,
  },
];

export function FoundryPage() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <Reveal>
            <h1>The Foundry.</h1>
            <p className="lede" style={{ marginTop: 18 }}>
              SolsticeAI Foundry is a separate community workspace for open-source releases, fine-tunes
              and inference experiments. It is distinct from the Solstice-AI research org.
            </p>
          </Reveal>
        </div>
      </section>
      <section className="section">
        <div className="wrap split even">
          <Reveal>
            <p className="muted">Research org, primary</p>
            <h2>Solstice-AI</h2>
            <p className="lede" style={{ marginTop: 16 }}>
              The main organisation: open checkpoints, four corpora, two Spaces including Mission
              Control.
            </p>
            <p className="muted">49 models, 4 datasets, 2 spaces</p>
            <div className="row">
              <a className="btn btn-primary" href={HF} target="_blank" rel="noopener noreferrer">
                Open org
              </a>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="muted">Community workspace</p>
            <h2>SolsticeAI Foundry</h2>
            <p className="lede" style={{ marginTop: 16 }}>
              A separate community org hosting open-source model releases, fine-tunes and inference
              experiments. Everything under this namespace is community-contributed.
            </p>
            <div className="row">
              <a className="btn btn-primary" href="https://huggingface.co/SolsticeAIFoundry" target="_blank" rel="noopener noreferrer">
                Open Foundry
              </a>
            </div>
          </Reveal>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <h2>Open repositories.</h2>
          <div className="list-plain" style={{ marginTop: 28 }}>
            {REPOS.map((repo) => (
              <a className="list-row" key={repo.name} href={repo.href} target="_blank" rel="noopener noreferrer">
                <div>
                  <h3>{repo.name}</h3>
                  <p className="muted">{repo.body}</p>
                  <p className="muted">{repo.meta}</p>
                </div>
                <span className="muted">{repo.stars}</span>
              </a>
            ))}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <h2>Named shoulders.</h2>
          <p className="lede" style={{ marginTop: 16 }}>
            Solstice builds the integration and curation layer. The algorithms underneath belong to the
            people who proved them.
          </p>
          <div className="list-plain" style={{ marginTop: 28 }}>
            {CREDITS.map((c) => (
              <a className="list-row" key={c.who} href={c.href} target="_blank" rel="noopener noreferrer">
                <div>
                  <p className="muted">{c.who}</p>
                  <h3>{c.what}</h3>
                  <p className="muted">{c.body}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
