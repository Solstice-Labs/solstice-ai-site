import { Link } from "react-router-dom";
import { CrescentLogo } from "./CrescentLogo";
import { DISCORD, GITHUB, HF, NAV, SITE, X_URL } from "../data/content";

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-grid">
        <div>
          <Link to="/" className="brand">
            <CrescentLogo size={24} className="brand-crescent" />
            SolsticeAI
          </Link>
          <p style={{ marginTop: 16 }}>
            Efficient intelligence. Built for the real world. Open frontier infrastructure on Hugging Face.
          </p>
          <p>
            <a href={SITE}>solsticeai.ml</a>
          </p>
        </div>
        <div>
          <h3>Site</h3>
          {NAV.map((item) => (
            <Link key={item.to} to={item.to}>
              {item.label}
            </Link>
          ))}
        </div>
        <div>
          <h3>Upstream</h3>
          <a href="https://arxiv.org/abs/2504.19874" target="_blank" rel="noopener noreferrer">
            TurboQuant, Google Research
          </a>
          <a href="https://huggingface.co/DavidAU" target="_blank" rel="noopener noreferrer">
            NEO imatrix, DavidAU
          </a>
          <a href="https://heretic-project.org/" target="_blank" rel="noopener noreferrer">
            Heretic, p-e-w
          </a>
          <a href="https://github.com/ggml-org/llama.cpp" target="_blank" rel="noopener noreferrer">
            llama.cpp
          </a>
          <a href={GITHUB} target="_blank" rel="noopener noreferrer">
            Solstice-Labs
          </a>
        </div>
        <div>
          <h3>Find us</h3>
          <a href={HF} target="_blank" rel="noopener noreferrer">
            Hugging Face SolsticeAI
          </a>
          <a href={GITHUB} target="_blank" rel="noopener noreferrer">
            GitHub Solstice-Labs
          </a>
          <a href={X_URL} target="_blank" rel="noopener noreferrer">
            X @TheSolsticeAI
          </a>
          <a href={DISCORD} target="_blank" rel="noopener noreferrer">
            Discord
          </a>
        </div>
      </div>
      <div className="wrap footer-base">
        <span>© 2026 Solstice-AI. Licences declared per repository.</span>
        <a href={SITE}>solsticeai.ml</a>
      </div>
    </footer>
  );
}
