import { State, getParams, setQuery } from "ura";
import { useMutation, useQuery } from "@/services/query.js";
import api from "@/services/api.js";
import { currentToken } from "@/services/session.js";
import type { Chat, ChatReply, History, Message } from "@/services/types.js";

type Sitting = {
  id: number;
  title: string;
  messages: Message[];
};

function stickBottom(stamp: string) {
  const box = document.querySelector(".bubbles") as HTMLElement | null;
  if (!box || box.dataset.stamp === stamp) return;
  box.dataset.stamp = stamp;
  box.scrollTop = box.scrollHeight;
}

function clipTitle(text: string) {
  const clean = text.trim() || "New chat";
  return clean.length > 42 ? `${clean.slice(0, 42)}…` : clean;
}

export function useChat() {
  const signed = !!currentToken();
  const chats = useQuery<Chat[]>("chats", () =>
    signed ? api.get<Chat[]>("/api/chats") : Promise.resolve([]),
  );
  const asked = Number(getParams().thread || "0");
  const [picked, setPicked] = State(asked > 0 ? asked : 0);
  const [sittings, setSittings] = State([] as Sitting[]);
  const [nextId, setNextId] = State(1);
  const history = useQuery<History>(["history", picked()], () =>
    signed && picked() ? api.get<History>(`/api/chats/${picked()}`) : Promise.resolve({ messages: [] }),
  );
  const send = useMutation<ChatReply, { query: string; chatId: number; history: Message[] }>((vars) =>
    api.post("/api/chat", vars),
  );
  const [draft, setDraft] = State("");
  const [flash, setFlash] = State("");
  const [waiting, setWaiting] = State(false);
  const [pending, setPending] = State("");
  const saved = chats.data || [];
  const local = sittings();
  const sitting = local.find((row) => row.id === picked());
  const rows = signed ? history.data?.messages || [] : sitting?.messages || [];
  const list = signed ? saved : local.map((row) => ({ id: row.id, userId: 0, title: row.title }));
  const current = list.find((chat) => chat.id === picked());
  const heading = signed ? (current?.title || "New chat") : (current?.title || "Guest chat");

  const remember = (id: number, title: string, messages: Message[]) => {
    const next = sittings().map((row) =>
      row.id === id ? { id, title, messages } : row,
    );
    if (!next.find((row) => row.id === id)) next.push({ id, title, messages });
    setSittings(next);
  };

  const pick = (id: number) => {
    setPicked(id);
    setQuery("thread", id ? String(id) : null);
  };

  const settle = () => {
    if (!signed || picked() || !saved.length) return;
    pick(saved[saved.length - 1].id);
  };

  const follow = () => {
    stickBottom(`${rows.length}:${pending()}:${waiting()}:${rows[rows.length - 1]?.content || ""}`);
  };

  const openNew = async () => {
    setPending("");
    setFlash("");
    if (!signed) {
      const id = nextId();
      setNextId(id + 1);
      setSittings([...sittings(), { id, title: "New chat", messages: [] }]);
      pick(id);
      return;
    }
    try {
      const chat = await api.post<Chat>("/api/chats", { title: "New chat" });
      pick(chat.id);
      chats.refetch();
    } catch (error) {
      setFlash(error instanceof Error ? error.message : "could not start a chat");
    }
  };

  const speak = async () => {
    const query = draft().trim();
    if (!query || waiting()) return;
    setFlash("");
    setDraft("");
    setWaiting(true);
    let chatId = picked();
    let prior = signed ? history.data?.messages || [] : sitting?.messages || [];
    if (!signed) {
      if (!chatId) {
        chatId = nextId();
        setNextId(chatId + 1);
        pick(chatId);
      }
      prior = sittings().find((row) => row.id === chatId)?.messages || [];
      remember(chatId, clipTitle(prior[0]?.content || query), [
        ...prior,
        { id: prior.length + 1, chatId, role: "user", content: query },
      ]);
    } else {
      setPending(query);
    }
    try {
      const got = await send.mutate({ query, chatId: signed ? picked() : 0, history: prior });
      if (!signed) {
        remember(chatId, clipTitle(prior[0]?.content || query), [
          ...prior,
          { id: prior.length + 1, chatId, role: "user", content: query },
          { id: prior.length + 2, chatId, role: "assistant", content: got.response },
        ]);
        return;
      }
      setPending("");
      pick(got.chatId);
      chats.refetch();
      history.refetch();
    } catch (error) {
      if (!signed) remember(chatId, sitting?.title || "New chat", prior);
      setPending("");
      setDraft(query);
      setFlash(error instanceof Error ? error.message : "could not send");
    } finally {
      setWaiting(false);
    }
  };

  const onKey = (event: KeyboardEvent) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      speak();
    }
  };

  return {
    signed,
    list,
    picked: picked(),
    heading,
    hint: signed ? "Saved on the shelf" : "This sitting only",
    note: signed ? "" : "Guest notes stay on this page.",
    rows,
    pending: pending(),
    loading: signed && !!picked() && history.loading && rows.length === 0,
    waiting: waiting(),
    flash: flash(),
    draft: draft(),
    settle,
    follow,
    openNew,
    pick,
    onDraft: (event: any) => setDraft(event.target.value),
    onKey,
    onSend: (event: Event) => {
      event.preventDefault();
      speak();
    },
  };
}
