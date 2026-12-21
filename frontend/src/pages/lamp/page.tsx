import ButtonLink from "@/_components/atoms/ButtonLink.js";
import { useLamp } from "./hooks.js";

export const title = "Lamp · Lantern";

function Lamp() {
  const lamp = useLamp();

  return (
    <main>
      <section className="wrap lamp-page">
        <header className="page-hero" data-reveal>
          <p className="kicker">The lamp</p>
          <h1>How this room is lit.</h1>
          <p className="lead">{lamp.line} The voice is {lamp.model}. Nothing in this house leaves the machine.</p>
        </header>
        <div className="lamp-grid">
          {lamp.lamps.map((row) => (
            <article className="lamp-card" key={row.id}>
              <p className="kicker">{row.room} · {row.voice}</p>
              <h2>{row.name}</h2>
              <p className="lead">{row.notes}</p>
              <p className="lead">{row.model} · temp {row.temperature} · {row.contextChars} chars</p>
            </article>
          ))}
        </div>
      </section>

      <section className="wrap split" data-reveal>
        <div className="split-photo">
          <img src="/assets/lamp.jpg" alt="A stack of worn books on a pale shelf" />
        </div>
        <div>
          <p className="kicker">Stay local</p>
          <h2>The answer is made here, then brought back to the page.</h2>
          <p className="lead">Lantern talks to a voice on this machine. The room does not send the sitting away to be kept somewhere else.</p>
        </div>
      </section>

      <section className="wrap split" data-reveal>
        <div>
          <p className="kicker">Guest first</p>
          <h2>You can sit without writing your name in the book.</h2>
          <p className="lead">A guest sitting lives on the room page. Close it, and the page forgets. That is the quiet bargain of visiting without an account.</p>
          <div className="hero-actions">
            <ButtonLink href="/chat">Sit as a guest</ButtonLink>
          </div>
        </div>
        <div className="split-photo">
          <img src="/assets/still.jpg" alt="A fountain pen resting on a handwritten page" />
        </div>
      </section>

      <section className="wrap split" data-reveal>
        <div className="split-photo">
          <img src="/assets/hero.jpg" alt="A long library aisle under hanging lamps" />
        </div>
        <div>
          <p className="kicker">Keep the book</p>
          <h2>An account is how a thread becomes a volume on the shelf.</h2>
          <p className="lead">Sign in and the sittings stay. Return later, open the marked page, and continue from the last line.</p>
          <div className="hero-actions">
            <ButtonLink href="/shelf">Open the shelf</ButtonLink>
            <ButtonLink href="/signup" variant="outline">Create account</ButtonLink>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Lamp;
