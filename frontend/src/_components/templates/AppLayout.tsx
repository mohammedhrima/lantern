import { paintChrome, useLayout } from "./hooks.js";
import Mark from "@/_components/atoms/Mark.js";
import ButtonLink from "@/_components/atoms/ButtonLink.js";

function AppLayout(_props: { children?: unknown }, children: unknown) {
  const chrome = useLayout();

  return (
    <div className={`shell ${chrome.chatMode ? "chat-mode" : ""} ${chrome.homeMode ? "home-mode" : ""}`}>
      <exec call={() => paintChrome()} />
      <header className={`top ${chrome.menu ? "open" : ""}`}>
        <a className="logo" href="/">
          <Mark letter="L" />
          <span>Lantern</span>
        </a>
        <button
          className="burger"
          type="button"
          aria-label="Menu"
          onclick={chrome.toggleMenu}
        >
          <span></span>
          <span></span>
        </button>
        <nav className="nav">
          <a className={chrome.chatOn ? "on" : ""} href="/chat">Room</a>
          <a className={chrome.shelfOn ? "on" : ""} href="/shelf">Shelf</a>
        </nav>
        <div className="who">
          {chrome.signed ? (
            <ButtonLink href="/account" variant="outline">{chrome.email || "Account"}</ButtonLink>
          ) : (
            <ButtonLink href="/login" variant="outline">Sign in</ButtonLink>
          )}
        </div>
      </header>
      <div className="page" key={chrome.path}>{children}</div>
      <footer className="foot">
        <p>Lantern. Local chat on this machine.</p>
      </footer>
    </div>
  );
}

export default AppLayout;
