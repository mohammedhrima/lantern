import { State } from "ura";
import { useQuery } from "@/services/query.js";
import api from "@/services/api.js";
import { currentToken } from "@/services/session.js";
import type { Chat } from "@/services/types.js";

export function useShelf() {
  const signed = !!currentToken();
  const chats = useQuery<Chat[]>("chats", () =>
    signed ? api.get<Chat[]>("/api/chats") : Promise.resolve([]),
  );
  const [flash, setFlash] = State("");

  const closeBook = async (id: number) => {
    setFlash("");
    try {
      await api.del(`/api/chats/${id}`);
      chats.refetch();
    } catch (error) {
      setFlash(error instanceof Error ? error.message : "could not delete the thread");
    }
  };

  return {
    signed,
    loading: chats.loading,
    list: signed ? chats.data || [] : [],
    flash: flash(),
    closeBook,
  };
}
