import { useEffect, useState } from "react";
import { SEEDED_LEADERBOARD } from "../data/content";
import type { LeaderboardModel } from "../data/types";
import { fetchLeaderboard } from "./hf";

let cache: { models: LeaderboardModel[]; live: boolean; error: string | null } | null = null;
let pending: Promise<{ models: LeaderboardModel[]; live: boolean; error: string | null }> | null = null;

export function useLeaderboard() {
  const [state, setState] = useState(
    cache ?? { models: SEEDED_LEADERBOARD, live: false, error: null as string | null },
  );
  const [loading, setLoading] = useState(!cache);

  useEffect(() => {
    let alive = true;
    if (cache) {
      setState(cache);
      setLoading(false);
      return;
    }
    pending ??= fetchLeaderboard();
    pending.then((result) => {
      cache = result;
      if (alive) {
        setState(result);
        setLoading(false);
      }
    });
    return () => {
      alive = false;
    };
  }, []);

  return { ...state, loading };
}

export function findLive(
  models: LeaderboardModel[],
  needle: string,
): LeaderboardModel | undefined {
  return models.find((m) => m.id.includes(needle) || m.name.includes(needle));
}
