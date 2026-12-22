import AuthCard from "@/_components/organisms/AuthCard.js";
import { useLogin } from "./hooks.js";

export const title = "Sign in · Lantern";

function Login() {
  const form = useLogin();

  return (
    <main className="auth-page">
      <h1>Sign in</h1>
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
    </main>
  );
}

export default Login;
