// =============================================================
// APP — navigasi, router hash, onboarding
// =============================================================
(function () {
  const E = KJ.esc;
  const NAV = [
    ["home", "🏠", "Dashboard"], ["map", "🗺️", "Peta"], ["hangul", "🔤", "Hangul"], ["grammar", "🧩", "Grammar"],
    ["vocab", "📚", "Kosakata"], ["games", "🎮", "Arcade"], ["topik", "📝", "TOPIK"], ["agency", "🎤", "Agency"],
    ["resources", "🔗", "Sumber"], ["settings", "⚙️", "Pengaturan"]
  ];
  const BOTTOM = ["home", "map", "vocab", "games", "topik"];

  function buildChrome() {
    document.getElementById("nav").innerHTML = NAV.map(n => `<a href="#/${n[0]}" data-nav="${n[0]}"><span class="ico">${n[1]}</span>${n[2]}</a>`).join("");
    document.getElementById("bottomnav").innerHTML = BOTTOM.map(id => { const n = NAV.find(x => x[0] === id); return `<a href="#/${id}" data-nav="${id}"><span class="ico">${n[1]}</span>${n[2]}</a>`; }).join("")
      + `<a href="#" id="moreBtn"><span class="ico">☰</span>Lainnya</a>`;
    document.getElementById("moreBtn").onclick = e => {
      e.preventDefault();
      KJ.modal(`<h2>Menu</h2><div class="grid g2">${NAV.map(n => `<a class="btn ghost" href="#/${n[0]}" onclick="KJ.closeModal()">${n[1]} ${n[2]}</a>`).join("")}</div>`);
    };
  }

  KJ.refreshChrome = function () {
    const box = document.getElementById("sideRank"); if (!box) return;
    const r = KJ.rank();
    box.innerHTML = `<div class="row between"><b class="ko">${r.cur[1]}</b><span>🔥 ${KJ.streakAlive()}</span></div>
      <div class="bar" style="margin:8px 0 6px"><i style="width:${r.pct}%"></i></div>
      <div class="muted">${KJ.S.xp} XP${r.next ? " · " + (r.next[0] - KJ.S.xp) + " lagi ke " + r.next[1] : ""}</div>`;
  };

  KJ.router = function () {
    if (KJ.cleanup) { try { KJ.cleanup(); } catch (e) { } KJ.cleanup = null; }
    KJ.keyHandler = null;
    if ("speechSynthesis" in window) speechSynthesis.cancel();
    KJ.closeModal();
    const parts = (location.hash.replace(/^#\/?/, "") || "home").split("/").map(decodeURIComponent);
    const name = parts[0], view = KJ.views[name] || KJ.views.home;
    document.querySelectorAll("[data-nav]").forEach(a => a.classList.toggle("active", a.dataset.nav === (KJ.views[name] ? name : "home") || (name === "boss" && a.dataset.nav === "map")));
    const root = document.getElementById("view");
    try { view(root, parts.slice(1)); }
    catch (err) { console.error(err); root.innerHTML = `<div class="card"><h2>Ups, ada error</h2><p class="muted">${E(err.message)}</p><a class="btn" href="#/home">Kembali ke Dashboard</a></div>`; }
    window.scrollTo(0, 0);
    KJ.refreshChrome();
  };

  function onboarding() {
    KJ.modal(`<div style="text-align:center"><div style="font-size:56px">🇰🇷✨</div><h2>Selamat datang di 한국어 여정!</h2>
      <p class="muted">Perjalanan dari nol sampai TOPIK 6 — dan kerja di agensi entertainment.</p></div>
      <label class="lbl">Nama panggilan</label><input type="text" id="obName" placeholder="mis. Rina">
      <label class="lbl">Berapa lama kamu belajar per hari?</label>
      <select id="obMode"><option value="kilat">⚡ Kilat — ±15–20 menit</option><option value="serius">🔥 Serius — 1–2 jam</option></select>
      <label class="lbl">Target</label>
      <select id="obLvl"><option value="4">TOPIK 4 — minimum untuk melamar kerja</option><option value="5" selected>TOPIK 5 — kompetitif di agensi</option><option value="6">TOPIK 6 — fasih</option></select>
      <p class="small muted">Bisa diubah kapan saja di Pengaturan. Progres tersimpan di browser ini (gunakan Ekspor backup untuk pindah perangkat).</p>
      <button class="btn grad block lg" id="obGo">Mulai perjalanan 🚀</button>`);
    document.getElementById("obGo").onclick = () => {
      const s = KJ.S.settings;
      s.name = document.getElementById("obName").value.trim();
      s.mode = document.getElementById("obMode").value;
      s.targetLevel = +document.getElementById("obLvl").value;
      s.onboarded = true; KJ.save(); KJ.closeModal(); KJ.router();
      KJ.toast("화이팅! Mulai dari Hangul dulu ya 💪");
    };
  }

  document.addEventListener("keydown", e => {
    if (e.key === "Escape") KJ.closeModal();
    if (KJ.keyHandler && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) KJ.keyHandler(e);
  });
  matchMedia("(prefers-color-scheme: dark)").addEventListener("change", KJ.applyTheme);
  addEventListener("hashchange", KJ.router);

  KJ.applyTheme();
  buildChrome();
  KJ.router();
  if (!KJ.S.settings.onboarded) onboarding();
})();
