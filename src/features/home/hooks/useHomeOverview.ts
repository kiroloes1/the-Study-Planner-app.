import { useCallback, useEffect, useState } from "react";
import { homeService } from "../services/home.service";
import { HomeOverview } from "../types/public.types";

const EMPTY: HomeOverview = {
  stats: { totalTasks: 0, completedTasks: 0, pendingTasks: 0, percent: 0 },
  categories: [],
  tasks: [],
  activeTasks: [],
  activeCount: 0,
  userName: null,
};

export function useHomeOverview() {
  const [overview, setOverview] = useState<HomeOverview>(EMPTY);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async (silent = false) => {
    if (!silent) setLoading(true);
    setError(null);
    try {
      setOverview(await homeService.getOverview());
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to load home data");
    } finally {
      if (!silent) setLoading(false);
    }
  }, []);

  useEffect(() => {
    const t = setTimeout(() => { void load(); }, 0);
    return () => clearTimeout(t);
  }, [load]);

  return { overview, loading, error, refresh: load };
}
