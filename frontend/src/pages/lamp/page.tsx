import { navigate } from "ura";

export const title = "Lantern";

function Lamp() {
  return (
    <main>
      <exec call={() => navigate("/")} />
    </main>
  );
}

export default Lamp;
