import ButtonLink from "@/_components/atoms/ButtonLink.js";

export const title = "Lost · Lantern";

function Missing() {
  return (
    <main className="wrap missing">
      <h1>This page is not here.</h1>
      <ButtonLink href="/">Back</ButtonLink>
    </main>
  );
}

export default Missing;
