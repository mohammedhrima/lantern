import Button from "@/_components/atoms/Button.js";
import { useAccount } from "./hooks.js";

export const title = "Account · Lantern";

function Account() {
  const account = useAccount();

  return (
    <main className="account-page">
      <exec call={() => account.guard()} />
      <ura-if cond={account.signed}>
        <h1>Account</h1>
        <p className="lead">{account.email}</p>
        <Button variant="outline" onclick={account.leave}>Leave</Button>
      </ura-if>
    </main>
  );
}

export default Account;
