import { useEffect, useState } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import Lenis from "lenis";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { AnvilPage } from "./pages/AnvilPage";
import { DataPage } from "./pages/DataPage";
import { FoundryPage } from "./pages/FoundryPage";
import { HomePage } from "./pages/HomePage";
import { LeaderboardPage } from "./pages/LeaderboardPage";
import { LogPage } from "./pages/LogPage";
import { ModelsPage } from "./pages/ModelsPage";
import { ProtiumPage } from "./pages/ProtiumPage";
import { ResearchPage } from "./pages/ResearchPage";
import { SystemsPage } from "./pages/SystemsPage";

export default function App() {
  const location = useLocation();
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;
    const lenis = new Lenis({ autoRaf: true, lerp: 0.09 });
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? window.scrollY / max : 0);
    };
    lenis.on("scroll", onScroll);
    return () => {
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <>
      <div className="wash" aria-hidden="true" />
      <div className="vignette" aria-hidden="true" />
      <div className="grain" aria-hidden="true" />
      <div className="progress" style={{ transform: `scaleX(${progress})` }} aria-hidden="true" />
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/models" element={<ModelsPage />} />
          <Route path="/protium" element={<ProtiumPage />} />
          <Route path="/data" element={<DataPage />} />
          <Route path="/anvil" element={<AnvilPage />} />
          <Route path="/leaderboard" element={<LeaderboardPage />} />
          <Route path="/research" element={<ResearchPage />} />
          <Route path="/systems" element={<SystemsPage />} />
          <Route path="/foundry" element={<FoundryPage />} />
          <Route path="/log" element={<LogPage />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
