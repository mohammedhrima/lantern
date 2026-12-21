import ButtonLink from "@/_components/atoms/ButtonLink.js";

export const title = "Lost · Lantern";

function Missing() {
  return (
    <main className="wrap missing">
      <p className="kicker">404</p>
      <h1>This page is not in the book.</h1>
      <p className="lead">The room you asked for is not on this shelf.</p>
      <ButtonLink href="/">Return home</ButtonLink>
    </main>
  );
}

export default Missing;
