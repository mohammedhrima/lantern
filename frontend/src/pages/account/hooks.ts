import { navigate } from "ura";
import { useQuery } from "@/services/query.js";
import api from "@/services/api.js";
import { clearToken, currentToken } from "@/services/session.js";
import type { Me } from "@/services/types.js";

export function useAccount() {
  const signed = !!currentToken();
  const me = useQuery<Me>("me", () =>
    signed ? api.get<Me>("/api/auth/me") : Promise.resolve(undefined as unknown as Me),
  );

  const guard = () => {
    if (!signed) navigate("/login");
  };

  const leave = () => {
    clearToken();
    navigate("/");
  };

  return {
    signed,
    email: me.data?.email || "",
    guard,
    leave,
  };
}
