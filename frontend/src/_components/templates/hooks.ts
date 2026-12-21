import { State, getCurrentRoute, onNavigate } from "ura";
import { useQuery } from "@/services/query.js";
import api from "@/services/api.js";
import { active, currentToken } from "@/services/session.js";
import type { Health, Me } from "@/services/types.js";

export function paintChrome() {
  const top = document.querySelector(".top");
  const onScroll = () => {
    if (!top) return;
    top.classList.toggle("scrolled", window.scrollY > 18);
  };
  onScroll();

  const seen = new WeakSet<Element>();
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) entry.target.classList.add("in");
      }
    },
    { threshold: 0.01, rootMargin: "80px 0px 80px 0px" },
  );
  const scan = () => {
    for (const node of Array.from(document.querySelectorAll("[data-reveal]"))) {
      if (seen.has(node)) continue;
      seen.add(node);
      io.observe(node);
      const box = node.getBoundingClientRect();
      if (box.bottom > 0 && box.top < window.innerHeight) node.classList.add("in");
    }
  };
  scan();

  const state = window as any;
  if (state.__lampChrome) {
    state.__lampScan = scan;
    scan();
    return;
  }
  state.__lampChrome = true;
  state.__lampScan = scan;
  window.addEventListener("scroll", onScroll, { passive: true });
  const mo = new MutationObserver(() => state.__lampScan?.());
  mo.observe(document.body, { childList: true, subtree: true });
}

export function useLayout() {
  const path = getCurrentRoute();
  const token = currentToken();
  const me = useQuery<Me>("me", () =>
    token ? api.get<Me>("/api/auth/me") : Promise.resolve(undefined as unknown as Me),
  );
  const health = useQuery<Health>("health", () => api.get<Health>("/api/health"));
  const [menu, setMenu] = State(false);
  const signed = !!token;
  const volumes = health.data?.volumes || 0;
  const chip = health.data?.status === "ok" ? `${volumes} volumes · lamp on` : "lamp warming";

  onNavigate(() => setMenu(false));

  return {
    path,
    signed,
    email: me.data?.email || "",
    chip,
    menu: menu(),
    homeMode: path === "/" || path === "/home",
    chatMode: path === "/chat",
    homeOn: active("/"),
    chatOn: active("/chat"),
    shelfOn: active("/shelf"),
    lampOn: active("/lamp"),
    accountOn: active("/account") || active("/login") || active("/signup"),
    toggleMenu: () => setMenu(!menu()),
  };
}
