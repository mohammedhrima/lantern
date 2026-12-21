import AuthCard from "@/_components/organisms/AuthCard.js";
import { useSignup } from "./hooks.js";

export const title = "Create account · Lantern";

function Signup() {
  const form = useSignup();

  return (
    <main className="wrap account-page">
      <section className="account-split">
        <div className="account-photo">
          <img src="/assets/still.jpg" alt="A fountain pen resting on a handwritten page" />
        </div>
        <div>
          <p className="kicker">Create account</p>
          <h1>Keep the thread.</h1>
          <p className="lead">An account writes each sitting down so the shelf can remember. The voice stays on this machine.</p>
          <AuthCard
            action="Create account"
            email={form.email}
            password={form.password}
            flash={form.flash}
            waiting={form.waiting}
            switchHref="/login"
            switchText="Already keep a shelf?"
            switchAction="Sign in"
            onEmail={form.onEmail}
            onPassword={form.onPassword}
            onSubmit={form.submit}
          />
        </div>
      </section>
    </main>
  );
}

export default Signup;
