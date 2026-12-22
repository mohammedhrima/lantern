import ThreadShelf from "@/_components/organisms/ThreadShelf.js";
import { useShelf } from "./hooks.js";

export const title = "Shelf · Lantern";

function Shelf() {
  const shelf = useShelf();

  return (
    <main className="wrap shelf-page">
      <h1>Shelf</h1>
      <ThreadShelf
        signed={shelf.signed}
        loading={shelf.loading}
        list={shelf.list}
        flash={shelf.flash}
        onClose={shelf.closeBook}
      />
    </main>
  );
}

export default Shelf;
