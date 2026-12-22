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
          <EmptyState title="Sign in to keep threads." />
          <div className="shelf-actions">
            <ButtonLink href="/login">Sign in</ButtonLink>
            <a className="shelf-back" href="/chat">Back to the room</a>
          </div>
        </div>
      </ura-if>
      <ura-if cond={props.signed && props.loading && props.list.length === 0}>
        <p className="lead">Opening the shelf…</p>
      </ura-if>
      <ura-if cond={props.signed && !props.loading && props.list.length === 0}>
        <div className="shelf-empty">
          <EmptyState title="No saved threads yet." />
          <ButtonLink href="/chat">Start</ButtonLink>
        </div>
      </ura-if>
      <ura-if cond={!!props.flash}>
        <p className="lead">{props.flash}</p>
      </ura-if>
      <div className="shelf-list">
        <ura-loop on={props.list} by="id">
          {(chat: Chat) => (
            <article className="shelf-row">
              <h2>{chat.title}</h2>
              <div className="shelf-actions">
                <ButtonLink href={`/chat?thread=${chat.id}`}>Open</ButtonLink>
                <Button variant="ghost" onclick={() => props.onClose(chat.id)}>Delete</Button>
              </div>
            </article>
          )}
        </ura-loop>
      </div>
    </div>
  );
}

export default ThreadShelf;
