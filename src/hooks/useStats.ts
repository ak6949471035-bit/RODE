import { useQuery } from "@tanstack/react-query";
import { api, buildUrl } from "@shared/routes";

// Poll intervals in ms
const POLL_INTERVAL_FAST = 10000; // 10s for now playing
const POLL_INTERVAL_SLOW = 30000; // 30s for stats/history

export function useNowPlaying() {
  return useQuery({
    queryKey: [api.stations.nowPlaying.path],
    queryFn: async () => {
      const res = await fetch(api.stations.nowPlaying.path);
      if (!res.ok) throw new Error("Failed to fetch now playing");
      return api.stations.nowPlaying.responses[200].parse(await res.json());
    },
    refetchInterval: POLL_INTERVAL_FAST,
  });
}

export function useOverallStats() {
  return useQuery({
    queryKey: [api.stats.overall.path],
    queryFn: async () => {
      const res = await fetch(api.stats.overall.path);
      if (!res.ok) throw new Error("Failed to fetch overall stats");
      return api.stats.overall.responses[200].parse(await res.json());
    },
    refetchInterval: POLL_INTERVAL_SLOW,
  });
}

export function useTimelineStats(days: number = 7) {
  return useQuery({
    queryKey: [api.stats.timeline.path, days],
    queryFn: async () => {
      const url = buildUrl(api.stats.timeline.path) + `?days=${days}`;
      const res = await fetch(url);
      if (!res.ok) throw new Error("Failed to fetch timeline");
      return api.stats.timeline.responses[200].parse(await res.json());
    },
    refetchInterval: POLL_INTERVAL_SLOW,
  });
}

export function useRotationStats(daysAgo: number = 0, limit: number = 20) {
  return useQuery({
    queryKey: [api.stats.rotation.path, daysAgo, limit],
    queryFn: async () => {
      const url = buildUrl(api.stats.rotation.path) + `?daysAgo=${daysAgo}&limit=${limit}`;
      const res = await fetch(url);
      if (!res.ok) throw new Error("Failed to fetch rotation stats");
      return api.stats.rotation.responses[200].parse(await res.json());
    },
    refetchInterval: POLL_INTERVAL_SLOW,
  });
}

export function usePlayHistory(limit: number = 50) {
  return useQuery({
    queryKey: [api.history.list.path, limit],
    queryFn: async () => {
      const url = buildUrl(api.history.list.path) + `?limit=${limit}`;
      const res = await fetch(url);
      if (!res.ok) throw new Error("Failed to fetch history");
      return api.history.list.responses[200].parse(await res.json());
    },
    refetchInterval: POLL_INTERVAL_SLOW,
  });
}

export function useDailyHistory(stationId: string, days: number = 30) {
  return useQuery({
    queryKey: [api.history.daily.path, stationId, days],
    queryFn: async () => {
      const url = buildUrl(api.history.daily.path) + `?stationId=${stationId}&days=${days}`;
      const res = await fetch(url);
      if (!res.ok) throw new Error("Failed to fetch daily history");
      return api.history.daily.responses[200].parse(await res.json());
    },
    refetchInterval: POLL_INTERVAL_SLOW,
  });
}