// Shell: navigation, hash router (#/view/param…), onboarding.
import { signal } from "@preact/signals";
import type { ComponentType } from "preact";
import { useEffect, useState } from "preact/hooks";
import { rank, streakAlive } from "./core/gamify";
import { S, commit, useRev } from "./core/state";
import { stopSpeech } from "./core/tts";
import { toast } from "./core/events";
import { Bar } from "./ui/bits";
import { Overlays, closeModal, isModalOpen, openModal } from "./ui/overlay";
import { Home } from "./views/Home";
import { MapView } from "./views/MapView";
import { Hangul } from "./views/Hangul";
import { GrammarView } from "./views/GrammarView";
import { Vocab } from "./views/Vocab";
import { Boss } from "./views/Boss";
import { Games } from "./views/Games";
import { Topik } from "./views/Topik";
import { Agency } from "./views/Agency";
import { Resources } from "./views/Resources";
import { SettingsView } from "./views/SettingsView";
import { Speak } from "./views/Speak";
import { Today } from "./views/Today";
import { GuideBar } from "./components/GuideBar";
import { UpdateBanner } from "./ui/pwa";
import { SyncSignIn } from "./components/SyncCard";
import { syncConfigured } from "./core/sync";

export type ViewProps = { params: string[] };

const NAV: [string, string, string][] = [
  ["home", "🏠", "Dashboard"], ["today", "📍", "Hari ini"], ["map", "🗺️", "Peta"], ["hangul", "🔤", "Hangul"], ["grammar", "🧩", "Grammar"],
  ["vocab", "📚", "Kosakata"], ["games", "🎮", "Arcade"], ["topik", "📝", "TOPIK"], ["agency", "🎤", "Agency"],
  ["speak", "🎙️", "Bicara"], ["resources", "🔗", "Sumber"], ["settings", "⚙️", "Pengaturan"],
];
const BOTTOM = ["home", "today", "map", "vocab", "topik"];

const VIEWS: Record<string, ComponentType<ViewProps>> = {
  home: Home, today: Today, map: MapView, hangul: Hangul, grammar: GrammarView, vocab: Vocab, boss: Boss,
  games: Games, topik: Topik, agency: Agency, speak: Speak, resources: Resources, settings: SettingsView,
};

const readHash = () => location.hash.replace(/^#\/?/, "") || "home";
const hash = signal(readHash());

function SideRank() {
  useRev();
  const r = rank(), s = S();
  return (
    <div class="side-rank">
      <div class="row between"><b class="ko">{r.cur[1]}</b><span>🔥 {streakAlive()}</span></div>
      <Bar pct={r.pct} style="margin:8px 0 6px" />
      <div class="muted">{s.xp} XP{r.next ? ` · ${r.next[0] - s.xp} lagi ke ${r.next[1]}` : ""}</div>
    </div>
  );
}

function MoreMenu() {
  return (
    <>
      <h2>Menu</h2>
      <div class="grid g2">{NAV.map(n => <a key={n[0]} class="btn ghost" href={`#/${n[0]}`} onClick={closeModal}>{n[1]} {n[2]}</a>)}</div>
    </>
  );
}

function Onboarding() {
  const [name, setName] = useState("");
  const [mode, setMode] = useState<"kilat" | "serius">("kilat");
  const [lvl, setLvl] = useState(5);
  const [fromOther, setFromOther] = useState(false);
  const start = () => {
    Object.assign(S().settings, { name: name.trim(), mode, targetLevel: lvl, onboarded: true });
    commit(); closeModal();
    location.hash = "#/today";
    toast("파이팅! Ikuti Panduan hari ini, langkah demi langkah 💪");
  };
  return (
    <>
      <div style="text-align:center"><div style="font-size:56px" aria-hidden="true">🇰🇷✨</div><h2>Selamat datang di 한국어 여정!</h2>
        <p class="muted">Perjalanan dari nol sampai TOPIK 6 — dan kerja di agensi entertainment.</p></div>
      <label class="lbl" for="obName">Nama panggilan</label>
      <input type="text" id="obName" placeholder="mis. Rina" value={name} onInput={e => setName(e.currentTarget.value)} />
      <label class="lbl" for="obMode">Berapa lama kamu belajar per hari?</label>
      <select id="obMode" value={mode} onChange={e => setMode(e.currentTarget.value as "kilat" | "serius")}>
        <option value="kilat">⚡ Kilat — ±15–20 menit</option><option value="serius">🔥 Serius — 1–2 jam</option>
      </select>
      <label class="lbl" for="obLvl">Target</label>
      <select id="obLvl" value={String(lvl)} onChange={e => setLvl(+e.currentTarget.value)}>
        <option value="4">TOPIK 4 — minimum untuk melamar kerja</option><option value="5">TOPIK 5 — kompetitif di agensi</option><option value="6">TOPIK 6 — fasih</option>
      </select>
      <p class="small muted">Bisa diubah kapan saja di Pengaturan. Progres tersimpan di browser ini (gunakan Ekspor backup untuk pindah perangkat).</p>
      <button class="btn grad block lg" onClick={start}>Mulai perjalanan 🚀</button>
      {syncConfigured() && (fromOther
        ? <div style="margin-top:16px"><h3 style="margin:0 0 4px">Lanjutkan dari perangkat lain</h3>
            <p class="small muted" style="margin-top:0">Masuk dengan email yang kamu pakai untuk sync di perangkat lain. Profil dan progresmu akan langsung muncul di sini.</p>
            <SyncSignIn onDone={() => { closeModal(); toast("Progres dari perangkat lain sudah masuk ✓"); }} /></div>
        : <button class="btn ghost block" style="margin-top:10px" onClick={() => setFromOther(true)}>Sudah punya progres di perangkat lain? Masuk untuk sync</button>)}
    </>
  );
}

export function App() {
  useEffect(() => {
    const onHash = () => { stopSpeech(); closeModal(); hash.value = readHash(); scrollTo(0, 0); };
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape" && isModalOpen()) closeModal(); };
    addEventListener("hashchange", onHash);
    addEventListener("keydown", onKey);
    if (!S().settings.onboarded) openModal(<Onboarding />);
    return () => { removeEventListener("hashchange", onHash); removeEventListener("keydown", onKey); };
  }, []);

  const parts = hash.value.split("/").map(p => { try { return decodeURIComponent(p); } catch { return p; } });
  const name = VIEWS[parts[0]] ? parts[0] : "home";
  const View = VIEWS[name];
  const activeNav = name === "boss" ? "map" : name;
  const navLink = (id: string) => {
    const n = NAV.find(x => x[0] === id)!;
    return <a key={id} href={`#/${id}`} class={activeNav === id ? "active" : ""} aria-current={activeNav === id ? "page" : undefined}><span class="ico" aria-hidden="true">{n[1]}</span>{n[2]}</a>;
  };

  return (
    <>
      <UpdateBanner />
      <div class="app">
        <aside class="sidebar">
          <a class="brand" href="#/home" style="text-decoration:none;color:inherit">
            <div class="brand-logo ko" aria-hidden="true">한</div>
            <div><b class="ko">한국어 여정</b><small>Korean Journey · 0 → TOPIK 6</small></div>
          </a>
          <nav class="nav" aria-label="Menu utama">{NAV.map(n => navLink(n[0]))}</nav>
          <SideRank />
        </aside>
        <main class="main" id="view">
          <GuideBar view={name} />
          <ErrorBoundary key={hash.value}><View params={parts.slice(1)} /></ErrorBoundary>
        </main>
      </div>
      <nav class="bottomnav" aria-label="Menu bawah">
        {BOTTOM.map(navLink)}
        <a href="#" onClick={e => { e.preventDefault(); openModal(<MoreMenu />); }}><span class="ico" aria-hidden="true">☰</span>Lainnya</a>
      </nav>
      <Overlays />
    </>
  );
}

import { Component, type ComponentChildren } from "preact";
class ErrorBoundary extends Component<{ children: ComponentChildren }, { err: Error | null }> {
  state = { err: null as Error | null };
  static getDerivedStateFromError(err: Error) { return { err }; }
  componentDidCatch(err: Error) { console.error(err); }
  render() {
    if (this.state.err) return <div class="card"><h2>Ups, ada error</h2><p class="muted">{this.state.err.message}</p><a class="btn" href="#/home">Kembali ke Dashboard</a></div>;
    return this.props.children;
  }
}
