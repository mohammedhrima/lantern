import { useQuery } from "@/services/query.js";
import api from "@/services/api.js";
import type { Health } from "@/services/types.js";

export function useHome() {
  const health = useQuery<Health>("health", () => api.get<Health>("/api/health"));
  return { warming: !!health.data && health.data.status !== "ok" };
}
