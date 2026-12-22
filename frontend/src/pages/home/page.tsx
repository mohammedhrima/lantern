import ButtonLink from "@/_components/atoms/ButtonLink.js";
import { useHome } from "./hooks.js";

export const title = "Lantern";

function Home() {
  const home = useHome();

  return (
    <main>
      <section className="hero">
        <div className="hero-photo">
          <img src="/assets/hero.jpg" alt="A long library aisle under hanging lamps" />
        </div>
        <div className="hero-shade"></div>
        <div className="hero-copy wrap">
          <p className="kicker">A room for thinking out loud</p>
          <h1>Sit with the lamp<br />already lit.</h1>
          <p className="lead">Ask a question, wait for the page to answer, and keep the thread if you want it later. Guest notes stay in the room. An account writes them onto the shelf.</p>
          <ura-if cond={home.warming}>
            <p className="hero-status">The local voice is warming.</p>
          </ura-if>
          <div className="hero-actions">
            <ButtonLink href="/chat">Open the room</ButtonLink>
            <ButtonLink href="/shelf" variant="outline">Open the shelf</ButtonLink>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Home;
