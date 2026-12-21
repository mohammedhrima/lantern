import ThreadShelf from "@/_components/organisms/ThreadShelf.js";
import { useShelf } from "./hooks.js";

export const title = "Shelf · Lantern";

function Shelf() {
  const shelf = useShelf();

  return (
    <main className="wrap shelf-page">
      <header className="page-hero" data-reveal>
        <p className="kicker">The shelf</p>
        <h1>A book for every thread.</h1>
        <p className="lead">Come back the way you return to a marked page. Open a volume, continue the sitting, or close a book you no longer need.</p>
      </header>
      <ThreadShelf
        signed={shelf.signed}
        loading={shelf.loading}
        list={shelf.list}
        flash={shelf.flash}
        onClose={shelf.closeBook}
      />

      <section className="catalog" data-reveal>
        <div className="block-head">
          <p className="kicker">House catalog</p>
          <h2>{shelf.volumes.length} volumes on the house shelf.</h2>
        </div>
        <div className="tag-row">
          {shelf.tags.map((tag) => (
            <span className="tag-chip" key={tag.id}>{tag.name}</span>
          ))}
        </div>
        <div className="shelf-grid">
          {shelf.volumes.map((volume) => (
            <article className="shelf-book" key={volume.id}>
              <span className="shelf-spine"></span>
              <p className="kicker">{volume.author} · {volume.year}</p>
              <h2>{volume.title}</h2>
              <p className="lead">{volume.blurb}</p>
              <p className="lead">{volume.pages} pages · {volume.room} · {volume.rating}/5</p>
            </article>
          ))}
        </div>
      </section>

      <section className="catalog" data-reveal>
        <div className="block-head">
          <p className="kicker">Margin notes</p>
          <h2>Lines kept beside the books.</h2>
        </div>
        <div className="note-list">
          {shelf.notes.map((note) => (
            <article className="note-card" key={note.id}>
              <p className="kicker">{note.kind}{note.pinned ? " · pinned" : ""}</p>
              <p>{note.body}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

export default Shelf;
