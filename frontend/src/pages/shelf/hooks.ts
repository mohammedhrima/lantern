import { State } from "ura";
import { useQuery } from "@/services/query.js";
import api from "@/services/api.js";
import { currentToken } from "@/services/session.js";
import type { Chat, Note, Tag, Volume } from "@/services/types.js";

export function useShelf() {
  const signed = !!currentToken();
  const chats = useQuery<Chat[]>("chats", () =>
    signed ? api.get<Chat[]>("/api/chats") : Promise.resolve([]),
  );
  const volumes = useQuery<Volume[]>("volumes", () => api.get<Volume[]>("/api/volumes"));
  const tags = useQuery<Tag[]>("tags", () => api.get<Tag[]>("/api/tags"));
  const notes = useQuery<Note[]>("notes", () => api.get<Note[]>("/api/notes"));
  const [flash, setFlash] = State("");

  const closeBook = async (id: number) => {
    setFlash("");
    try {
      await api.del(`/api/chats/${id}`);
      chats.refetch();
    } catch (error) {
      setFlash(error instanceof Error ? error.message : "could not close the book");
    }
  };

  return {
    signed,
    loading: chats.loading,
    list: signed ? chats.data || [] : [],
    volumes: volumes.data || [],
    tags: tags.data || [],
    notes: notes.data || [],
    flash: flash(),
    closeBook,
  };
}
