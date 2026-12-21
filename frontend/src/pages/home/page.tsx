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
          <div className="hero-actions">
            <ButtonLink href="/chat">Open the room</ButtonLink>
            <ButtonLink href="/shelf" variant="outline">Open the shelf</ButtonLink>
          </div>
        </div>
        <div className="hero-scroll">scroll</div>
      </section>

      <section className="wrap lamp-line" data-reveal>
        {home.lamp} · {home.model}
      </section>

      <section className="wrap split" data-reveal>
        <div className="split-photo">
          <img src="/assets/still.jpg" alt="A fountain pen resting on a handwritten page" />
        </div>
        <div>
          <p className="kicker">How a sitting is kept</p>
          <h2>Arrive, speak, leave the page as you found the light.</h2>
          <ol className="steps">
            <li><strong>01</strong><span>Open the room as a guest, or sign in first.</span></li>
            <li><strong>02</strong><span>Write a line and wait for the reply to land.</span></li>
            <li><strong>03</strong><span>Keep the thread on the shelf, or let the page forget it.</span></li>
          </ol>
        </div>
      </section>

      <section className="wrap block">
        <div className="block-head" data-reveal>
          <p className="kicker">The house</p>
          <h2>Four quiet rooms.</h2>
        </div>
        <div className="cards cards-four">
          <article className="card" data-reveal>
            <h3>The room</h3>
            <p>Sit and speak. The voice lives on this machine and brings the answer back.</p>
            <a href="/chat">Enter</a>
          </article>
          <article className="card" data-reveal>
            <h3>The shelf</h3>
            <p>Signed-in threads sit like marked books. Open one and continue from the last line.</p>
            <a href="/shelf">Browse</a>
          </article>
          <article className="card" data-reveal>
            <h3>The lamp</h3>
            <p>Read how the room is lit, what stays local, and what a guest sitting forgets.</p>
            <a href="/lamp">Read</a>
          </article>
          <article className="card" data-reveal>
            <h3>The account</h3>
            <p>Sign in to write the book down. Leave from the account page when you are done.</p>
            <a href="/account">Keep a thread</a>
          </article>
        </div>
      </section>

      <section className="wrap split" data-reveal>
        <div>
          <p className="kicker">A shelf, not a feed</p>
          <h2>Come back to a thread the way you return to a marked page.</h2>
          <p className="lead">Saved chats sit in their own room. Open one, continue, or start a new page when the last thought has gone quiet.</p>
          <div className="hero-actions">
            <ButtonLink href="/shelf">Open the shelf</ButtonLink>
            <ButtonLink href="/chat" variant="outline">Start a page</ButtonLink>
          </div>
        </div>
        <div className="split-photo">
          <img src="/assets/lamp.jpg" alt="A stack of worn books on a pale shelf" />
        </div>
      </section>
    </main>
  );
}

export default Home;
