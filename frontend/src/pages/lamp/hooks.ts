import { useQuery } from "@/services/query.js";
import api from "@/services/api.js";
import type { Health, Lamp } from "@/services/types.js";

export function useLamp() {
  const health = useQuery<Health>("health", () => api.get<Health>("/api/health"));
  const lamps = useQuery<Lamp[]>("lamps", () => api.get<Lamp[]>("/api/lamps"));
  const lit = health.data?.status === "ok";
  return {
    line: lit ? "The lamp is on." : "The lamp is warming.",
    model: health.data?.model || "the local voice",
    lamps: lamps.data || [],
  };
}
