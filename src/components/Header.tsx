import { useState } from "react";
import { NavLink } from "react-router-dom";
import { CrescentLogo } from "./CrescentLogo";
import { HF, NAV } from "../data/content";

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <header className="site-header">
        <div className="nav">
          <NavLink to="/" className="brand" onClick={() => setOpen(false)}>
            <CrescentLogo className="brand-crescent" />
            SolsticeAI
          </NavLink>
          <nav className="nav-links" aria-label="Primary">
            {NAV.map((item) => (
              <NavLink key={item.to} to={item.to}>
                {item.label}
              </NavLink>
            ))}
          </nav>
          <a className="nav-cta desktop" href={HF} target="_blank" rel="noopener noreferrer">
            Hugging Face
          </a>
          <button
            className="burger"
            aria-label="Menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </header>
      <div className={`menu ${open ? "open" : ""}`}>
        <NavLink to="/" className="menu-brand" onClick={() => setOpen(false)}>
          <CrescentLogo size={28} className="brand-crescent" />
          SolsticeAI
        </NavLink>
        <NavLink to="/" onClick={() => setOpen(false)}>
          Home
        </NavLink>
        {NAV.map((item) => (
          <NavLink key={item.to} to={item.to} onClick={() => setOpen(false)}>
            {item.label}
          </NavLink>
        ))}
        <a href={HF} target="_blank" rel="noopener noreferrer">
          Hugging Face
        </a>
      </div>
    </>
  );
}
