// =============================================================
// VIEWS: Arcade game — Speed Quiz, Match, Susun Kalimat, Ketik, Listening
// =============================================================
(function () {
  const E = KJ.esc, V = KJ.views = KJ.views || {};

  V.games = function (root, params) {
    const g = params[0];
    if (g === "match") return match(root, params[1]);
    if (g === "speed") return speed(root, params[1]);
    if (g === "susun") return susun(root, +params[1] || Math.max(1, Math.min(6, KJ.currentLevel())));
    if (g === "ketik") return ketik(root, params[1]);
    if (g === "listen") return listenGame(root);
    const lvl = Math.max(1, Math.min(6, KJ.currentLevel()));
    const games = [
      ["speed", "⚡", "Speed Quiz", "60 detik, jawab sebanyak mungkin. Salah = -3 detik!", "Rekor: " + KJ.S.stats.speedBest],
      ["match", "🎴", "Match Game", "Pasangkan 6 kata Korea dengan artinya secepat mungkin.", KJ.S.stats.matchBest ? "Rekor: " + KJ.S.stats.matchBest + " dtk" : "Belum ada rekor"],
      ["susun/" + lvl, "🧱", "Susun Kalimat", "Susun potongan kata jadi kalimat yang benar (melatih urutan & grammar).", "Level " + lvl],
      ["ketik", "⌨️", "Ketik Hangul", "Lihat arti, ketik kata Koreanya. Latih ejaan & keyboard Korea.", "Butuh keyboard Korea"],
      ["listen", "🎧", "Listening Challenge", "Dengarkan kata/kalimat lalu pilih artinya. Latih telinga untuk TOPIK.", KJ.S.stats.listenRight + " jawaban benar"]
    ];
    root.innerHTML = `<div class="topbar"><div><h1>🎮 Arcade</h1><div class="sub">Belajar sambil main — semua game memakai kata yang levelnya sesuai progresmu</div></div></div>
      <div class="grid g3">${games.map(x => `<a class="card deck" href="#/games/${x[0]}" style="text-decoration:none;color:inherit">
        <div style="font-size:40px">${x[1]}</div><h3>${x[2]}</h3><p class="muted small">${x[3]}</p><span class="chip">${E(x[4])}</span></a>`).join("")}</div>`;
  };

  // pool kata: level sekarang + sebelumnya, prioritaskan yang sudah dipelajari
  function wordPool(deckId) {
    if (deckId) { const d = KJ.deckById(deckId); if (d) return KJ.parseDeck(d); }
    const lvl = Math.max(1, Math.min(7, KJ.currentLevel()));
    let pool = []; for (let l = 1; l <= lvl; l++) pool = pool.concat(KJ.allWords(l));
    const learned = pool.filter(w => KJ.isLearned(w.cid));
    return learned.length >= 12 ? learned.concat(KJ.sample(pool, 20)) : pool;
  }

  // ---------- Speed quiz ----------
  function speed(root, deckId) {
    const pool = wordPool(deckId);
    root.innerHTML = `<div class="card flash-wrap" style="text-align:center"><div style="font-size:56px">⚡</div><h2>Speed Quiz</h2><p class="muted">60 detik. Benar +1 poin, salah −3 detik.</p><p>Rekor: <b>${KJ.S.stats.speedBest}</b></p><button class="btn grad lg" id="go">Mulai!</button> <a class="btn ghost lg" href="#/games">Kembali</a></div>`;
    root.querySelector("#go").onclick = () => {
      let time = 60, score = 0, cur;
      const tick = setInterval(() => { time--; upd(); if (time <= 0) end(); }, 1000);
      KJ.cleanup = () => clearInterval(tick);
      function q() {
        cur = pool[Math.floor(Math.random() * pool.length)];
        const others = KJ.sample(pool.filter(w => w.id !== cur.id), 3);
        const opts = KJ.shuffle([cur].concat(others));
        root.innerHTML = `<div class="card flash-wrap"><div class="row between"><span class="timer" id="tm">${time}</span><b style="font-size:22px">⭐ ${score}</b></div>
          <div class="quiz-q ko" style="font-size:44px;margin:24px 0">${E(cur.ko)}</div>
          <div class="options">${opts.map(o => `<button class="opt" data-ok="${o === cur ? 1 : 0}">${E(o.id)}</button>`).join("")}</div></div>`;
        root.querySelectorAll(".opt").forEach(b => b.onclick = () => {
          if (b.dataset.ok === "1") { score++; KJ.bump("quiz"); q(); }
          else { time = Math.max(0, time - 3); b.classList.add("wrong"); upd(); }
        });
      }
      function upd() { const t = root.querySelector("#tm"); if (t) t.textContent = time; }
      function end() {
        clearInterval(tick);
        const rec = score > KJ.S.stats.speedBest; if (rec) KJ.S.stats.speedBest = score;
        KJ.save(); KJ.addXP(score * 2, "Speed Quiz"); KJ.checkBadges(); if (rec) KJ.confetti();
        root.innerHTML = `<div class="card flash-wrap" style="text-align:center"><div style="font-size:56px">${rec ? "🏆" : "⏱️"}</div><h2>${rec ? "Rekor baru!" : "Waktu habis!"}</h2><p style="font-size:40px;font-weight:900">${score}</p>
          <div class="row" style="justify-content:center"><button class="btn grad" id="again">Main lagi</button><a class="btn ghost" href="#/games">Arcade</a></div></div>`;
        root.querySelector("#again").onclick = () => speed(root, deckId);
      }
      q();
    };
  }

  // ---------- Match ----------
  function match(root, deckId) {
    const pool = wordPool(deckId);
    const set = KJ.sample(pool.filter((w, i, a) => a.findIndex(x => x.id === w.id) === i), 6);
    const tiles = KJ.shuffle(set.map((w, i) => ({ t: w.ko, k: i, ko: true })).concat(set.map((w, i) => ({ t: w.id, k: i, ko: false }))));
    let sel = null, left = 6, start = Date.now(), mistakes = 0;
    root.innerHTML = `<div class="flash-wrap"><div class="row between" style="margin-bottom:10px"><a href="#/games">← Arcade</a><span class="timer" id="mt">0.0</span></div>
      <div class="match-grid">${tiles.map((x, i) => `<button class="mtile ${x.ko ? "ko" : ""}" data-i="${i}">${E(x.t)}</button>`).join("")}</div></div>`;
    const timer = setInterval(() => { const el = root.querySelector("#mt"); if (el) el.textContent = ((Date.now() - start) / 1000).toFixed(1); }, 100);
    KJ.cleanup = () => clearInterval(timer);
    root.querySelectorAll(".mtile").forEach(b => b.onclick = () => {
      const x = tiles[+b.dataset.i];
      if (x.ko) KJ.speak(x.t);
      if (!sel) { sel = b; b.classList.add("sel"); return; }
      if (sel === b) { b.classList.remove("sel"); sel = null; return; }
      const y = tiles[+sel.dataset.i];
      if (y.k === x.k && y.ko !== x.ko) {
        b.classList.add("gone"); sel.classList.add("gone"); sel = null; left--;
        if (!left) {
          clearInterval(timer);
          const sec = Math.round((Date.now() - start) / 100) / 10 + mistakes * 2;
          const rec = !KJ.S.stats.matchBest || sec < KJ.S.stats.matchBest; if (rec) KJ.S.stats.matchBest = Math.round(sec);
          KJ.save(); KJ.bump("quiz", 6); KJ.addXP(15, "Match selesai"); KJ.checkBadges(); KJ.confetti();
          root.innerHTML = `<div class="card flash-wrap" style="text-align:center"><div style="font-size:56px">🎴</div><h2>${rec ? "Rekor baru!" : "Selesai!"}</h2>
            <p style="font-size:34px;font-weight:900">${sec.toFixed(1)} dtk</p><p class="muted">${mistakes} salah (+2 dtk/salah)</p>
            <div class="row" style="justify-content:center"><button class="btn grad" id="again">Main lagi</button><a class="btn ghost" href="#/games">Arcade</a></div></div>`;
          root.querySelector("#again").onclick = () => match(root, deckId);
        }
      } else {
        mistakes++; b.classList.add("wrong"); sel.classList.add("wrong");
        const s = sel; setTimeout(() => { b.classList.remove("wrong"); s.classList.remove("wrong", "sel"); }, 350); sel = null;
      }
    });
  }

  // ---------- Susun kalimat (dari contoh grammar) ----------
  function susun(root, level) {
    const list = KJ.grammarList(level).filter(g => KJ.exPlain(g.ex).split(" ").length >= 3);
    let n = 0, right = 0;
    const qs = KJ.sample(list, 8);
    function q() {
      if (n >= qs.length) {
        KJ.addXP(right * 4, "Susun kalimat");
        root.innerHTML = `<div class="card flash-wrap" style="text-align:center"><div style="font-size:56px">🧱</div><h2>${right}/${qs.length} benar</h2>
          <div class="row" style="justify-content:center"><button class="btn grad" id="again">Main lagi</button><a class="btn ghost" href="#/grammar/${level}">Grammar</a></div></div>`;
        root.querySelector("#again").onclick = () => susun(root, level); return;
      }
      const g = qs[n], target = KJ.exPlain(g.ex).split(" ");
      let picked = [], pool = KJ.shuffle(target.map((w, i) => ({ w, i })));
      if (pool.every((p, i) => p.i === i)) pool.reverse();
      function draw() {
        root.innerHTML = `<div class="card flash-wrap" style="max-width:640px"><div class="row between small muted"><a href="#/games">← Arcade</a><span>TOPIK ${level} · ${n + 1}/${qs.length}</span></div>
          <p class="quiz-sub" style="margin-top:12px">Susun kalimat yang artinya:</p><div class="quiz-q" style="font-size:19px">"${E(g.tr)}"</div>
          <p class="small muted" style="text-align:center">Petunjuk grammar: <b class="ko">${E(g.pat)}</b></p>
          <div class="scramble-out ko" id="out">${picked.map((p, k) => `<button class="wtile" data-back="${k}">${E(p.w)}</button>`).join("")}</div>
          <div class="scramble-pool ko">${pool.map((p, k) => `<button class="wtile" data-k="${k}">${E(p.w)}</button>`).join("")}</div>
          <div class="row" style="margin-top:16px"><button class="btn grad" id="chk" ${pool.length ? "disabled" : ""}>Periksa</button><button class="btn ghost" id="rst">Ulang</button></div><div id="res"></div></div>`;
        root.querySelectorAll("[data-k]").forEach(b => b.onclick = () => { picked.push(pool.splice(+b.dataset.k, 1)[0]); draw(); });
        root.querySelectorAll("[data-back]").forEach(b => b.onclick = () => { pool.push(picked.splice(+b.dataset.back, 1)[0]); draw(); });
        root.querySelector("#rst").onclick = () => { pool = pool.concat(picked); picked = []; draw(); };
        root.querySelector("#chk").onclick = () => {
          const ok = picked.map(p => p.w).join(" ") === target.join(" ");
          if (ok) right++;
          KJ.bump("quiz");
          root.querySelector("#res").innerHTML = `<div class="explain">${ok ? "✅ Benar!" : "❌ Jawaban:"} <span class="ko">${KJ.exHTML(g.ex)}</span> ${KJ.speakBtn(g.ex)}</div><button class="btn grad block" id="nx" style="margin-top:10px">Lanjut →</button>`;
          root.querySelector("#chk").disabled = true;
          KJ.speak(g.ex);
          root.querySelector("#nx").onclick = () => { n++; q(); };
        };
      }
      draw();
    }
    q();
  }

  // ---------- Ketik Hangul ----------
  function ketik(root, deckId) {
    const pool = wordPool(deckId).filter(w => !/[()/]/.test(w.ko));
    let n = 0, right = 0; const qs = KJ.sample(pool, 10);
    function q() {
      if (n >= qs.length) {
        KJ.addXP(right * 3, "Ketik Hangul");
        root.innerHTML = `<div class="card flash-wrap" style="text-align:center"><div style="font-size:56px">⌨️</div><h2>${right}/${qs.length} benar</h2><div class="row" style="justify-content:center"><button class="btn grad" id="again">Main lagi</button><a class="btn ghost" href="#/games">Arcade</a></div></div>`;
        root.querySelector("#again").onclick = () => ketik(root, deckId); return;
      }
      const w = qs[n];
      root.innerHTML = `<div class="card flash-wrap"><div class="row between small muted"><a href="#/games">← Arcade</a><span>${n + 1}/${qs.length}</span></div>
        <p class="quiz-sub" style="margin-top:14px">Ketik dalam Hangul:</p><div class="quiz-q">${E(w.id)}</div>
        <div class="row" style="justify-content:center;margin-bottom:10px"><button class="btn soft sm" data-say="${KJ.attr(w.ko)}">🔊 Petunjuk suara</button></div>
        <input type="text" id="ti" class="ko" autocomplete="off" autocapitalize="off" spellcheck="false" lang="ko" placeholder="여기에 입력하세요" style="font-size:24px;text-align:center">
        <button class="btn grad block" id="tc" style="margin-top:10px">Periksa (Enter)</button><div id="tr"></div>
        <p class="small muted" style="margin-top:10px">Belum punya keyboard Korea? Windows: Settings › Language › Add Korean. HP: tambahkan "Korean (2-beolsik)" di keyboard.</p></div>`;
      const inp = root.querySelector("#ti"); inp.focus();
      const check = () => {
        if (root.querySelector("#nx")) return root.querySelector("#nx").click();
        const ok = inp.value.trim().replace(/\s+/g, " ") === w.ko;
        if (ok) right++;
        KJ.bump("quiz");
        root.querySelector("#tr").innerHTML = `<div class="explain">${ok ? "✅ Tepat!" : "❌ Seharusnya:"} <b class="ko">${E(w.ko)}</b></div><button class="btn grad block" id="nx" style="margin-top:10px">Lanjut →</button>`;
        KJ.speak(w.ko);
        root.querySelector("#nx").onclick = () => { n++; q(); };
      };
      root.querySelector("#tc").onclick = check;
      inp.onkeydown = e => { if (e.key === "Enter" && !e.isComposing) check(); };
    }
    q();
  }

  // ---------- Listening challenge: kata + kalimat contoh grammar ----------
  function listenGame(root) {
    const lvl = Math.max(1, Math.min(6, KJ.currentLevel()));
    const words = KJ.genVocabQuiz(wordPool(), 6, "listen");
    const gl = []; for (let l = 1; l <= lvl; l++) gl.push(...KJ.grammarList(l));
    const sents = KJ.sample(gl, 6).map(g => {
      const others = KJ.sample(gl.filter(x => x.tr !== g.tr), 3), opts = KJ.shuffle([g].concat(others));
      return { q: "Apa arti kalimat yang kamu dengar?", say: g.ex, listen: true, options: opts.map(o => o.tr), answer: opts.indexOf(g), explain: KJ.exPlain(g.ex) };
    });
    KJ.runQuiz(root, KJ.shuffle(words.concat(sents)), { title: "Listening Challenge", restart: () => listenGame(root), backHash: "#/games",
      onFinish: (r, t) => { KJ.addXP(r * 2, "Listening"); KJ.checkBadges(); return {}; } });
  }
})();
