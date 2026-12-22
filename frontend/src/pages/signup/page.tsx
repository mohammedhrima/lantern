import AuthCard from "@/_components/organisms/AuthCard.js";
import { useSignup } from "./hooks.js";

export const title = "Create account · Lantern";

function Signup() {
  const form = useSignup();

  return (
    <main className="auth-page">
      <h1>Create account</h1>
      <AuthCard
        action="Create account"
        email={form.email}
        password={form.password}
        flash={form.flash}
        waiting={form.waiting}
        switchHref="/login"
        switchText="Already have an account?"
        switchAction="Sign in"
        onEmail={form.onEmail}
        onPassword={form.onPassword}
        onSubmit={form.submit}
      />
    </main>
  );
}

export default Signup;
