import ChatRail from "@/_components/organisms/ChatRail.js";
import ChatThread from "@/_components/organisms/ChatThread.js";
import { useChat } from "./hooks.js";

export const title = "Room · Lantern";

function ChatPage() {
  const chat = useChat();

  return (
    <main className="chat-shell">
      <exec call={() => chat.settle()} />
      <exec call={() => chat.follow()} />
      <ChatRail
        list={chat.list}
        picked={chat.picked}
        note={chat.note}
        onNew={chat.openNew}
        onPick={chat.pick}
      />
      <ChatThread
        heading={chat.heading}
        hint={chat.hint}
        rows={chat.rows}
        pending={chat.pending}
        loading={chat.loading}
        waiting={chat.waiting}
        flash={chat.flash}
        draft={chat.draft}
        emptyTitle="Ask anything."
        emptyText="The reply stays in this room. Press Enter to send."
        placeholder="Message Lantern"
        onDraft={chat.onDraft}
        onKey={chat.onKey}
        onSend={chat.onSend}
      />
    </main>
  );
}

export default ChatPage;
