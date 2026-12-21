import Button from "@/_components/atoms/Button.js";
import ButtonLink from "@/_components/atoms/ButtonLink.js";
import EmptyState from "@/_components/molecules/EmptyState.js";
import type { Chat } from "@/services/types.js";

type ThreadShelfProps = {
  signed: boolean;
  loading: boolean;
  list: Chat[];
  flash: string;
  onClose: (id: number) => void;
};

function ThreadShelf(props: ThreadShelfProps) {
  return (
    <div>
      <ura-if cond={!props.signed}>
        <div className="shelf-empty">
          <EmptyState
            kicker="Guest"
            title="The shelf waits for a keeper."
            text="A guest sitting stays in the room. Sign in and each thread is written down as a book you can return to."
          />
          <div className="hero-actions">
            <ButtonLink href="/login">Sign in</ButtonLink>
            <ButtonLink href="/chat" variant="outline">Sit as a guest</ButtonLink>
          </div>
        </div>
      </ura-if>
      <ura-if cond={props.signed && props.loading && props.list.length === 0}>
        <p className="lead">Opening the shelf…</p>
      </ura-if>
      <ura-if cond={props.signed && !props.loading && props.list.length === 0}>
        <div className="shelf-empty">
          <EmptyState
            kicker="Empty shelf"
            title="No threads kept yet."
            text="Open the room, write a first line, and the sitting will appear here as a marked book."
          />
          <ButtonLink href="/chat">Start a page</ButtonLink>
        </div>
      </ura-if>
      <ura-if cond={!!props.flash}>
        <p className="lead">{props.flash}</p>
      </ura-if>
      <div className="shelf-grid">
        <ura-loop on={props.list} by="id">
          {(chat: Chat, index: number) => (
            <article className="shelf-book" data-reveal>
              <span className="shelf-spine"></span>
              <p className="kicker">Volume {index + 1}</p>
              <h2>{chat.title}</h2>
              <p className="lead">Kept on this machine. Open the page to continue the sitting.</p>
              <div className="shelf-actions">
                <ButtonLink href={`/chat?thread=${chat.id}`}>Open the page</ButtonLink>
                <Button variant="ghost" onclick={() => props.onClose(chat.id)}>Close the book</Button>
              </div>
            </article>
          )}
        </ura-loop>
      </div>
    </div>
  );
}

export default ThreadShelf;
