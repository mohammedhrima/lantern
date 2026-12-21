import Button from "@/_components/atoms/Button.js";
import ButtonLink from "@/_components/atoms/ButtonLink.js";
import Card from "@/_components/atoms/Card.js";
import { useAccount } from "./hooks.js";

export const title = "Account · Lantern";

function Account() {
  const account = useAccount();

  return (
    <main className="wrap account-page">
      <section className="account-split">
        <div className="account-photo">
          <img src="/assets/hero.jpg" alt="A long library aisle under hanging lamps" />
        </div>
        <div>
          <p className="kicker">Account</p>
          <ura-if cond={!account.signed}>
            <h1>The shelf is closed.</h1>
            <p className="lead">Sign in to keep threads, or create an account if this is the first sitting you want written down.</p>
            <div className="hero-actions">
              <ButtonLink href="/login">Sign in</ButtonLink>
              <ButtonLink href="/signup" variant="outline">Create account</ButtonLink>
            </div>
          </ura-if>
          <ura-if cond={account.signed}>
            <h1>Your place at the lamp.</h1>
            <p className="lead">The email stays on this page. Leave from here when you want the room to forget the account.</p>
            <Card className="account-card">
              <p className="kicker">Keeper</p>
              <h2>{account.name || account.email || "Signed in"}</h2>
              <p className="lead">{account.email}</p>
              <p className="lead">{account.shelfLine}</p>
              <p className="lead">{account.houseLine}</p>
              <div className="hero-actions">
                <ButtonLink href="/shelf">Open the shelf</ButtonLink>
                <ButtonLink href="/chat" variant="outline">Open the room</ButtonLink>
                <Button variant="ghost" onclick={account.leave}>Leave</Button>
              </div>
            </Card>
          </ura-if>
        </div>
      </section>
    </main>
  );
}

export default Account;
