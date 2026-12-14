import { render } from "preact";
import "./styles/style.css";
import { App } from "./app";
import { today } from "./core/date";
import { on } from "./core/events";
import { S, loadFrom, rev, save } from "./core/state";
import { initTTS } from "./core/tts";
import { RankUp } from "./views/RankUp";
import { fireConfetti, openModal, showToast } from "./ui/overlay";
import { initPWA } from "./ui/pwa";
import { startAutoSync } from "./core/sync";

loadFrom(typeof localStorage !== "undefined" ? localStorage : null);

on("toast", showToast);
on("confetti", fireConfetti);
on("rankUp", r => openModal(<RankUp rank={r} />));

// Theme: auto follows the OS; re-applied whenever state changes.
const darkMq = matchMedia("(prefers-color-scheme: dark)");
const applyTheme = () => {
  const t = S().settings.theme;
  document.documentElement.setAttribute("data-theme", t === "dark" || (t === "auto" && darkMq.matches) ? "dark" : "light");
};
darkMq.addEventListener("change", applyTheme);
rev.subscribe(applyTheme);

// Active study time (PRD F10): +15 s every 15 s while visible and touched in the last 90 s.
let lastAct = Date.now();
for (const ev of ["click", "keydown", "touchstart", "scroll"]) addEventListener(ev, () => { lastAct = Date.now(); }, { passive: true });
setInterval(() => {
  if (document.visibilityState === "visible" && Date.now() - lastAct < 90_000) {
    const t = today(), s = S();
    s.secLog[t] = (s.secLog[t] ?? 0) + 15;
    save();
  }
}, 15_000);

initTTS(() => { rev.value++; });
render(<App />, document.getElementById("root")!);
initPWA();
startAutoSync();
