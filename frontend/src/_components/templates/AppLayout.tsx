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
          <span>
            Lantern
            <small>a quiet local room</small>
          </span>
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
          <a className={chrome.homeOn ? "on" : ""} href="/">Home</a>
          <a className={chrome.chatOn ? "on" : ""} href="/chat">Room</a>
          <a className={chrome.shelfOn ? "on" : ""} href="/shelf">Shelf</a>
          <a className={chrome.lampOn ? "on" : ""} href="/lamp">Lamp</a>
          <a className={chrome.accountOn ? "on" : ""} href="/account">Account</a>
        </nav>
        <div className="who">
          <span className="lamp-chip">{chrome.chip}</span>
          <ButtonLink className="top-cta" href="/chat">Open the room</ButtonLink>
          {chrome.signed ? (
            <a className={chrome.accountOn ? "account-link on" : "account-link"} href="/account">
              {chrome.email || "Account"}
            </a>
          ) : (
            <ButtonLink href="/login" variant="outline">Sign in</ButtonLink>
          )}
        </div>
      </header>
      <div className="page" key={chrome.path}>{children}</div>
      <footer className="foot">
        <div>
          <p className="logo-mini">Lantern</p>
          <p>A lamp, a page, and a local voice that stays on this machine.</p>
        </div>
        <div className="foot-links">
          <a href="/chat">Open the room</a>
          <a href="/shelf">Open the shelf</a>
          <a href="/lamp">The lamp</a>
          <a href="/account">Account</a>
        </div>
        <p className="foot-note">Ura · UraJS · MongoDB</p>
      </footer>
    </div>
  );
}

export default AppLayout;
