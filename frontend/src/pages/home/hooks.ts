import { useQuery } from "@/services/query.js";
import api from "@/services/api.js";
import type { Health } from "@/services/types.js";

export function useHome() {
  const health = useQuery<Health>("health", () => api.get<Health>("/api/health"));
  const lamp = health.data?.status === "ok" ? "the lamp is on" : "the lamp is warming";
  return { lamp, model: health.data?.model || "local voice" };
}
