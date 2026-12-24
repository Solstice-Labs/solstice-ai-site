import { SEEDED_LEADERBOARD } from "../data/content";
import type { LeaderboardModel } from "../data/types";

const URLS = [
  "https://huggingface.co/api/models?author=Solstice-AI&limit=100&expand[]=downloads&expand[]=downloadsAllTime&expand[]=likes&expand[]=pipeline_tag&expand[]=lastModified",
  "https://huggingface.co/api/models?author=SolsticeAI&limit=100&expand[]=downloads&expand[]=downloadsAllTime&expand[]=likes&expand[]=pipeline_tag&expand[]=lastModified",
];

function formatOf(name: string): string {
  const sn = name.toUpperCase();
  if (sn.includes("NVFP4")) return "NVFP4";
  if (sn.includes("GGUF")) return "GGUF";
  if (sn.includes("MLX")) return "MLX";
  if (sn.includes("MXFP4")) return "MXFP4";
  if (sn.includes("AWQ") || sn.includes("FP8")) return "FP8";
  return "OTHER";
}

type HfModel = {
  id?: string;
  downloads?: number;
  downloadsAllTime?: number;
  likes?: number;
  lastModified?: string;
};

export async function fetchLeaderboard(): Promise<{
  models: LeaderboardModel[];
  live: boolean;
  error: string | null;
}> {
  try {
    const results = await Promise.all(
      URLS.map(async (url) => {
        const res = await fetch(url);
        if (!res.ok) throw new Error("Hub request failed");
        return (await res.json()) as HfModel[];
      }),
    );
    const merged: LeaderboardModel[] = [];
    const seen = new Set<string>();
    for (const arr of results) {
      if (!Array.isArray(arr)) continue;
      for (const m of arr) {
        if (!m?.id || seen.has(m.id)) continue;
        seen.add(m.id);
        const shortName = m.id.includes("/") ? m.id.split("/")[1] : m.id;
        merged.push({
          id: m.id,
          name: shortName,
          fmt: formatOf(shortName),
          alltime: m.downloadsAllTime || m.downloads || 0,
          month: m.downloads || 0,
          likes: m.likes || 0,
          mod: (m.lastModified || "").slice(0, 10),
          url: "https://huggingface.co/" + m.id,
        });
      }
    }
    if (!merged.length) {
      return { models: SEEDED_LEADERBOARD, live: false, error: "The Hub returned no models." };
    }
    merged.sort((a, b) => b.alltime - a.alltime);
    return { models: merged, live: true, error: null };
  } catch {
    return {
      models: SEEDED_LEADERBOARD,
      live: false,
      error: "Live Hub data is unavailable. Showing the last published snapshot.",
    };
  }
}
