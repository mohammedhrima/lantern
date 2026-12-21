import AuthCard from "@/_components/organisms/AuthCard.js";
import { useLogin } from "./hooks.js";

export const title = "Sign in · Lantern";

function Login() {
  const form = useLogin();

  return (
    <main className="wrap account-page">
      <section className="account-split">
        <div className="account-photo">
          <img src="/assets/lamp.jpg" alt="A stack of books waiting on a shelf" />
        </div>
        <div>
          <p className="kicker">Sign in</p>
          <h1>Return to the shelf.</h1>
          <p className="lead">A guest sitting stays in the room. Sign in and the threads wait for you the next time the lamp is lit.</p>
          <AuthCard
            action="Sign in"
            email={form.email}
            password={form.password}
            flash={form.flash}
            waiting={form.waiting}
            switchHref="/signup"
            switchText="No account yet?"
            switchAction="Create one"
            onEmail={form.onEmail}
            onPassword={form.onPassword}
            onSubmit={form.submit}
          />
        </div>
      </section>
    </main>
  );
}

export default Login;
