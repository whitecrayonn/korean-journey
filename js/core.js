// =============================================================
// CORE — state (localStorage), XP/streak/badge, SRS, TTS, UI helpers
// =============================================================
(function () {
  const KEY = "kj_state_v1";
  const DAY = 86400000;

  // ---------- Date helpers ----------
  const today = () => dkey(new Date());
  function dkey(d) {
    const z = n => String(n).padStart(2, "0");
    return d.getFullYear() + "-" + z(d.getMonth() + 1) + "-" + z(d.getDate());
  }
  KJ.dkey = dkey; KJ.today = today;

  // ---------- State ----------
  const defaults = () => ({
    v: 1, created: Date.now(), xp: 0,
    xpLog: {}, secLog: {},
    streak: { count: 0, best: 0, last: null },
    settings: { name: "", mode: "kilat", targetLevel: 5, targetDate: "", theme: "auto", rate: 0.9, unlockAll: false, voice: "" },
    grammar: {}, cards: {}, custom: [], tasks: {}, boss: {}, badges: {},
    stats: { quizRight: 0, quizTotal: 0, listenRight: 0, speedBest: 0, matchBest: 0, hangulBest: 0 },
    writings: [], day: { date: null, newCards: 0, reviews: 0, grammar: 0, quiz: 0, listen: 0, task: 0, questBonus: false }
  });
  function load() {
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) return defaults();
      const s = JSON.parse(raw), d = defaults();
      // merge supaya field baru dari update website tetap ada
      for (const k in d) if (s[k] === undefined) s[k] = d[k];
      for (const k in d.settings) if (s.settings[k] === undefined) s.settings[k] = d.settings[k];
      for (const k in d.stats) if (s.stats[k] === undefined) s.stats[k] = d.stats[k];
      return s;
    } catch (e) { console.warn("State rusak, mulai baru", e); return defaults(); }
  }
  KJ.S = load();
  KJ.save = function () { try { localStorage.setItem(KEY, JSON.stringify(KJ.S)); } catch (e) { console.warn("Gagal simpan", e); } };
  KJ.resetAll = function () { KJ.S = defaults(); KJ.save(); };
  KJ.exportState = () => JSON.stringify(KJ.S, null, 1);
  KJ.importState = function (txt) {
    const s = JSON.parse(txt);
    if (!s || typeof s !== "object" || s.v !== 1) throw new Error("File bukan backup Korean Journey");
    KJ.S = s; KJ.save(); KJ.S = load();
  };

  // ---------- Daily counters ----------
  KJ.dayStat = function () {
    const S = KJ.S, t = today();
    if (S.day.date !== t) S.day = { date: t, newCards: 0, reviews: 0, grammar: 0, quiz: 0, listen: 0, task: 0, questBonus: false };
    return S.day;
  };
  KJ.bump = function (field, n) { KJ.dayStat()[field] += (n || 1); KJ.checkQuests(); KJ.save(); };

  // ---------- XP, streak, rank ----------
  KJ.addXP = function (n, why) {
    const S = KJ.S, t = today();
    const before = KJ.rank().idx;
    S.xp += n; S.xpLog[t] = (S.xpLog[t] || 0) + n;
    // streak
    if (S.streak.last !== t) {
      const y = dkey(new Date(Date.now() - DAY));
      S.streak.count = S.streak.last === y ? S.streak.count + 1 : 1;
      S.streak.last = t;
      S.streak.best = Math.max(S.streak.best, S.streak.count);
    }
    KJ.save();
    if (why) KJ.toast("+" + n + " XP · " + why);
    const after = KJ.rank().idx;
    if (after > before) {
      const r = KJ.ranks[after];
      KJ.confetti();
      KJ.modal(`<div style="text-align:center"><div style="font-size:64px">🏆</div><h2>Naik rank!</h2><p class="ko" style="font-size:28px;font-weight:900;margin:6px 0">${r[1]}</p><p class="muted">${r[2]} — terus semangat!</p><button class="btn grad" onclick="KJ.closeModal()">Gas lanjut!</button></div>`);
    }
    KJ.checkBadges();
    KJ.refreshChrome && KJ.refreshChrome();
  };
  KJ.rank = function () {
    let idx = 0; KJ.ranks.forEach((r, i) => { if (KJ.S.xp >= r[0]) idx = i; });
    const cur = KJ.ranks[idx], next = KJ.ranks[idx + 1];
    const pct = next ? Math.round((KJ.S.xp - cur[0]) / (next[0] - cur[0]) * 100) : 100;
    return { idx, cur, next, pct };
  };
  KJ.streakAlive = function () {
    const s = KJ.S.streak; if (!s.last) return 0;
    const y = dkey(new Date(Date.now() - DAY));
    return (s.last === today() || s.last === y) ? s.count : 0;
  };

  // ---------- Active study time tracker ----------
  let lastAct = Date.now();
  ["click", "keydown", "touchstart", "scroll"].forEach(ev => addEventListener(ev, () => { lastAct = Date.now(); }, { passive: true }));
  setInterval(() => {
    if (document.visibilityState === "visible" && Date.now() - lastAct < 90000) {
      const t = today(); KJ.S.secLog[t] = (KJ.S.secLog[t] || 0) + 15; KJ.save();
    }
  }, 15000);
  KJ.minutesOn = d => Math.round((KJ.S.secLog[d] || 0) / 60);
  KJ.avgMinutes = function (days) {
    let sum = 0; for (let i = 0; i < days; i++) sum += KJ.minutesOn(dkey(new Date(Date.now() - i * DAY)));
    return sum / days;
  };
  KJ.totalHours = () => Object.values(KJ.S.secLog).reduce((a, b) => a + b, 0) / 3600;

  // ---------- Quests ----------
  KJ.questList = function () {
    const d = KJ.dayStat(), serius = KJ.S.settings.mode === "serius";
    const q = serius ? [
      ["🔁", "Review 30 kartu", d.reviews, 30],
      ["✨", "Pelajari 15 kata baru", d.newCards, 15],
      ["🧩", "Pelajari 2 grammar", d.grammar, 2],
      ["🎯", "Jawab 20 soal kuis", d.quiz, 20],
      ["🎧", "Jawab 10 soal listening", d.listen, 10]
    ] : [
      ["🔁", "Review 10 kartu", d.reviews, 10],
      ["✨", "Pelajari 5 kata baru", d.newCards, 5],
      ["🎯", "Jawab 10 soal kuis", d.quiz, 10]
    ];
    return q.map(([ico, label, have, need]) => ({ ico, label, have: Math.min(have, need), need, done: have >= need }));
  };
  KJ.checkQuests = function () {
    const d = KJ.dayStat();
    if (!d.questBonus && KJ.questList().every(q => q.done)) {
      d.questBonus = true; KJ.save();
      setTimeout(() => { KJ.confetti(); KJ.addXP(KJ.S.settings.mode === "serius" ? 80 : 40, "Semua misi harian selesai! 🎉"); }, 300);
    }
  };

  // ---------- Badges ----------
  KJ.unlockBadge = function (id) {
    if (KJ.S.badges[id]) return;
    KJ.S.badges[id] = Date.now(); KJ.save();
    const b = KJ.badges.find(x => x[0] === id);
    if (b) { KJ.toast("🏅 Badge baru: " + b[2]); KJ.confetti(); }
  };
  KJ.checkBadges = function () {
    const S = KJ.S, words = KJ.learnedCount(), g = Object.keys(S.grammar).length, st = KJ.streakAlive();
    if (S.xp > 0) KJ.unlockBadge("first-step");
    if (st >= 3) KJ.unlockBadge("streak-3");
    if (st >= 7) KJ.unlockBadge("streak-7");
    if (st >= 30) KJ.unlockBadge("streak-30");
    if (words >= 50) KJ.unlockBadge("words-50");
    if (words >= 300) KJ.unlockBadge("words-300");
    if (words >= 1000) KJ.unlockBadge("words-1000");
    if (g >= 25) KJ.unlockBadge("grammar-25");
    if (g >= 100) KJ.unlockBadge("grammar-100");
    for (let l = 1; l <= 6; l++) if (S.boss[l] && S.boss[l].passed) KJ.unlockBadge("boss-" + l);
    if (S.writings.length >= 5) KJ.unlockBadge("writer");
    if (S.stats.speedBest >= 20) KJ.unlockBadge("speed-20");
    if (S.stats.matchBest && S.stats.matchBest <= 30) KJ.unlockBadge("matcher");
    if (S.stats.listenRight >= 50) KJ.unlockBadge("listener");
    if (S.stats.hangulBest >= 90) KJ.unlockBadge("hangul-master");
    const ag = KJ.stages.find(s => s.level === 7);
    if (ag && ag.tasks.every(t => S.tasks[t[0]])) KJ.unlockBadge("agency");
  };

  // ---------- Data helpers ----------
  KJ.parseDeck = function (deck) {
    if (deck._parsed) return deck._parsed;
    deck._parsed = deck.words.split(";").map(s => s.trim()).filter(Boolean).map(pair => {
      const [ko, id] = pair.split("|");
      return { ko: ko.trim(), id: (id || "").trim(), cid: deck.id + ":" + ko.trim(), deck: deck.id, level: deck.level };
    });
    return deck._parsed;
  };
  KJ.customDeck = function () {
    return { id: "custom", level: 99, icon: "⭐", title: "Kosakata Saya", words: "",
      _parsed: KJ.S.custom.map(w => ({ ko: w.ko, id: w.id, ex: w.ex || "", cid: "custom:" + w.ko, deck: "custom", level: 99 })) };
  };
  KJ.allDecks = () => KJ.vocabDecks.concat(KJ.S.custom.length ? [KJ.customDeck()] : []);
  KJ.deckById = id => id === "custom" ? KJ.customDeck() : KJ.vocabDecks.find(d => d.id === id);
  KJ.allWords = function (level) {
    let out = []; KJ.vocabDecks.forEach(d => { if (level == null || d.level === level) out = out.concat(KJ.parseDeck(d)); });
    return out;
  };
  KJ.grammarList = function (level) {
    return (KJ.grammar[level] || []).map((g, i) => ({ id: level + ":" + g[0], level, i, pat: g[0], mean: g[1], ex: g[2], tr: g[3], note: g[4] || "" }));
  };
  KJ.allGrammar = function () { let o = []; for (let l = 1; l <= 6; l++) o = o.concat(KJ.grammarList(l)); return o; };
  KJ.exPlain = ex => ex.replace(/[{}]/g, "");
  KJ.exHTML = ex => KJ.esc(ex).replace(/\{(.+?)\}/g, '<mark class="hl">$1</mark>');

  // ---------- SRS (SM-2 versi ringan) ----------
  KJ.card = cid => KJ.S.cards[cid];
  KJ.isLearned = cid => { const c = KJ.S.cards[cid]; return !!(c && c.ivl >= 1); };
  KJ.isMastered = cid => { const c = KJ.S.cards[cid]; return !!(c && c.ivl >= 21); };
  KJ.isDue = cid => { const c = KJ.S.cards[cid]; return !!(c && c.due <= Date.now()); };
  KJ.learnedCount = () => Object.values(KJ.S.cards).filter(c => c.ivl >= 1).length;
  KJ.dueCards = function (deckId) {
    const now = Date.now(); let words = [];
    KJ.allDecks().forEach(d => { if (!deckId || d.id === deckId) words = words.concat(KJ.parseDeck(d)); });
    return words.filter(w => { const c = KJ.S.cards[w.cid]; return c && c.due <= now; });
  };
  KJ.newCards = function (deckId, n) {
    let words = [];
    KJ.allDecks().forEach(d => { if (!deckId || d.id === deckId) words = words.concat(KJ.parseDeck(d)); });
    return words.filter(w => !KJ.S.cards[w.cid]).slice(0, n);
  };
  // rating: 0 lagi, 1 sulit, 2 bagus, 3 mudah. Return: true jika kartu perlu diulang di sesi ini
  KJ.rateCard = function (cid, r) {
    const now = Date.now(); let c = KJ.S.cards[cid];
    if (!c) c = { ivl: 0, ease: 2.5, reps: 0, lapses: 0, due: now };
    const isNew = !c.lo; // belum pernah "lulus" sekali pun
    if (r > 0) c.lo = 1;
    if (r === 0) { if (!isNew && c.ivl >= 1) c.lapses++; c.ivl = 0; c.ease = Math.max(1.3, c.ease - 0.2); c.due = now + 60 * 1000; }
    else if (c.ivl < 1) { c.ivl = r === 1 ? 1 : r === 2 ? 1 : 4; if (r === 1) c.ease = Math.max(1.3, c.ease - 0.15); c.due = now + c.ivl * DAY; }
    else {
      if (r === 1) { c.ivl = Math.max(1, c.ivl * 1.2); c.ease = Math.max(1.3, c.ease - 0.15); }
      if (r === 2) c.ivl = c.ivl * c.ease;
      if (r === 3) { c.ivl = c.ivl * c.ease * 1.3; c.ease += 0.15; }
      c.ivl = Math.min(c.ivl, 365); c.due = now + c.ivl * DAY;
    }
    c.reps++; KJ.S.cards[cid] = c;
    if (isNew && r > 0) { KJ.bump("newCards"); KJ.addXP(5); }
    else if (!isNew) { KJ.bump("reviews"); KJ.addXP(2); }
    KJ.save();
    return r === 0;
  };
  KJ.ivlLabel = function (cid, r) {
    const c = KJ.S.cards[cid];
    if (r === 0) return "1 mnt";
    let d;
    if (!c || c.ivl < 1) d = r === 3 ? 4 : 1;
    else d = r === 1 ? Math.max(1, c.ivl * 1.2) : r === 2 ? c.ivl * c.ease : c.ivl * c.ease * 1.3;
    d = Math.round(Math.min(d, 365));
    return d >= 30 ? Math.round(d / 30) + " bln" : d + " hr";
  };

  // ---------- Text-to-speech (suara Korea dari browser) ----------
  let koVoice = null;
  function pickVoice() {
    if (!("speechSynthesis" in window)) return;
    const vs = speechSynthesis.getVoices().filter(v => /^ko/i.test(v.lang));
    const pref = KJ.S.settings.voice;
    koVoice = vs.find(v => v.name === pref) || vs.find(v => /google|yuna|sora|heami|natural/i.test(v.name)) || vs[0] || null;
  }
  if ("speechSynthesis" in window) { pickVoice(); speechSynthesis.onvoiceschanged = pickVoice; }
  KJ.koVoices = () => ("speechSynthesis" in window) ? speechSynthesis.getVoices().filter(v => /^ko/i.test(v.lang)) : [];
  KJ.setVoice = name => { KJ.S.settings.voice = name; KJ.save(); pickVoice(); };
  let warned = false;
  KJ.speak = function (text, rate) {
    if (!("speechSynthesis" in window)) { KJ.toast("Browser ini tidak mendukung suara (TTS)"); return; }
    if (!koVoice) pickVoice();
    if (!koVoice && !warned) { warned = true; KJ.toast("Suara Korea belum terpasang — lihat Pengaturan › Suara"); }
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(KJ.exPlain(String(text)).replace(/[()·]/g, " "));
    u.lang = "ko-KR"; if (koVoice) u.voice = koVoice;
    u.rate = rate || KJ.S.settings.rate || 0.9;
    speechSynthesis.speak(u);
    return u;
  };
  // Membacakan dialog "여자: … / 남자: …" (ganti pitch per pembicara)
  KJ.speakScript = function (script, rate) {
    if (!("speechSynthesis" in window)) return;
    if (!koVoice) pickVoice();
    speechSynthesis.cancel();
    script.split("\n").forEach(line => {
      const m = line.match(/^(여자|남자)\s*:\s*(.*)$/);
      const u = new SpeechSynthesisUtterance(m ? m[2] : line);
      u.lang = "ko-KR"; if (koVoice) u.voice = koVoice;
      u.rate = rate || KJ.S.settings.rate || 0.9;
      u.pitch = m && m[1] === "남자" ? 0.75 : 1.15;
      speechSynthesis.speak(u);
    });
  };

  // ---------- UI helpers ----------
  KJ.esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  KJ.attr = s => KJ.esc(s).replace(/\n/g, "&#10;");
  KJ.shuffle = function (a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  KJ.sample = (a, n) => KJ.shuffle(a).slice(0, n);
  KJ.toast = function (msg) {
    let box = document.querySelector(".toast-box");
    if (!box) { box = document.createElement("div"); box.className = "toast-box"; document.body.appendChild(box); }
    const t = document.createElement("div"); t.className = "toast"; t.textContent = msg; box.appendChild(t);
    setTimeout(() => t.remove(), 2600);
  };
  KJ.modal = function (html) {
    KJ.closeModal();
    const bg = document.createElement("div"); bg.className = "modal-bg"; bg.id = "kj-modal";
    bg.innerHTML = `<div class="modal">${html}</div>`;
    bg.addEventListener("click", e => { if (e.target === bg) KJ.closeModal(); });
    document.body.appendChild(bg);
  };
  KJ.closeModal = () => { const m = document.getElementById("kj-modal"); if (m) m.remove(); };
  KJ.speakBtn = (text, cls) => `<button class="icon-btn ${cls || ""}" title="Dengarkan" data-say="${KJ.attr(text)}">🔊</button>`;
  // delegasi klik global untuk tombol suara
  document.addEventListener("click", e => {
    const b = e.target.closest("[data-say]");
    if (b) { e.stopPropagation(); KJ.speak(b.getAttribute("data-say")); }
  });

  // ---------- Confetti ----------
  KJ.confetti = function () {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let cv = document.getElementById("confetti");
    if (!cv) { cv = document.createElement("canvas"); cv.id = "confetti"; document.body.appendChild(cv); }
    const ctx = cv.getContext("2d"); cv.width = innerWidth; cv.height = innerHeight;
    const colors = ["#7c5cff", "#ff5fa2", "#19b8a6", "#f5a524", "#4f8cff"];
    const ps = Array.from({ length: 140 }, () => ({ x: Math.random() * cv.width, y: -20 - Math.random() * cv.height * .4, vx: (Math.random() - .5) * 4, vy: 2 + Math.random() * 4, r: 4 + Math.random() * 5, c: colors[Math.floor(Math.random() * 5)], a: Math.random() * 6 }));
    let f = 0;
    (function tick() {
      ctx.clearRect(0, 0, cv.width, cv.height);
      ps.forEach(p => { p.x += p.vx; p.y += p.vy; p.vy += .05; p.a += .1; ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.a); ctx.fillStyle = p.c; ctx.fillRect(-p.r / 2, -p.r / 2, p.r, p.r * .6); ctx.restore(); });
      if (++f < 150) requestAnimationFrame(tick); else ctx.clearRect(0, 0, cv.width, cv.height);
    })();
  };

  // ---------- Theme ----------
  KJ.applyTheme = function () {
    const t = KJ.S.settings.theme;
    const dark = t === "dark" || (t === "auto" && matchMedia("(prefers-color-scheme: dark)").matches);
    document.documentElement.setAttribute("data-theme", dark ? "dark" : "light");
  };

  // ---------- Progress per level ----------
  KJ.levelProgress = function (level) {
    const S = KJ.S;
    const g = KJ.grammarList(level), gDone = g.filter(x => S.grammar[x.id]).length;
    const w = KJ.allWords(level), wDone = w.filter(x => KJ.isLearned(x.cid)).length;
    const st = KJ.stages.find(s => s.level === level), tDone = st ? st.tasks.filter(t => S.tasks[t[0]]).length : 0;
    const parts = [];
    if (g.length) parts.push(gDone / g.length);
    if (w.length) parts.push(wDone / w.length);
    if (st) parts.push(tDone / st.tasks.length);
    if (level === 0) parts.push(Math.min(1, (S.stats.hangulBest || 0) / 90));
    const pct = parts.length ? Math.round(parts.reduce((a, b) => a + b, 0) / parts.length * 100) : 0;
    return { gDone, gTotal: g.length, wDone, wTotal: w.length, tDone, tTotal: st ? st.tasks.length : 0, pct };
  };
  KJ.stageDone = function (level) {
    if (level === 0) return (KJ.S.stats.hangulBest || 0) >= 80;
    if (level === 7) return KJ.levelProgress(7).pct >= 100;
    return !!(KJ.S.boss[level] && KJ.S.boss[level].passed);
  };
  KJ.currentLevel = function () { for (let l = 0; l <= 6; l++) if (!KJ.stageDone(l)) return l; return 7; };
  KJ.isUnlocked = function (level) {
    if (KJ.S.settings.unlockAll || level === 0) return true;
    if (level === 7) return KJ.stageDone(3) || KJ.currentLevel() >= 4;
    return KJ.stageDone(level - 1);
  };
})();
