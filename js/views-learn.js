// =============================================================
// VIEWS: Hangul, Grammar, Kosakata (flashcard SRS), Boss
// =============================================================
(function () {
  const E = KJ.esc, V = KJ.views = KJ.views || {};

  // ---------------- HANGUL ----------------
  V.hangul = function (root, params) {
    const H = KJ.hangul, tab = params[0] || "huruf";
    const tabs = [["huruf", "Huruf"], ["rakit", "Rakit suku kata"], ["batchim", "Batchim"], ["aturan", "Aturan bunyi"], ["kuis", "Kuis"]];
    root.innerHTML = `
      <div class="topbar"><div><h1>🔤 Hangul</h1><div class="sub">Langkah pertama: membaca aksara Korea (±1–2 minggu)</div></div></div>
      <div class="tabs">${tabs.map(t => `<a class="tab ${t[0] === tab ? "active" : ""}" href="#/hangul/${t[0]}">${t[1]}</a>`).join("")}</div>
      <div id="hv"></div>`;
    const hv = root.querySelector("#hv");
    const jamoCard = j => `<div class="jamo" data-j="${E(j[0])}"><div class="big ko">${j[0]}</div><div class="rom">${E(j[1])}</div><div class="nm ko">${j[2]}</div></div>`;
    if (tab === "huruf") {
      hv.innerHTML = `
        <div class="banner info">${E(H.structureNote)} <b>Klik huruf</b> untuk mendengar & melihat contoh.</div>
        <h3 class="section-title">Konsonan dasar (14)</h3><div class="jamo-grid">${H.consonants.map(jamoCard).join("")}</div>
        <h3 class="section-title">Konsonan ganda (5)</h3><div class="jamo-grid">${H.doubleConsonants.map(jamoCard).join("")}</div>
        <h3 class="section-title">Vokal dasar (10)</h3><div class="jamo-grid">${H.vowels.map(jamoCard).join("")}</div>
        <h3 class="section-title">Vokal gabungan (11)</h3><div class="jamo-grid">${H.compoundVowels.map(jamoCard).join("")}</div>`;
      const all = H.consonants.concat(H.doubleConsonants, H.vowels, H.compoundVowels);
      hv.querySelectorAll(".jamo").forEach(el => el.onclick = () => {
        const j = all.find(x => x[0] === el.dataset.j);
        KJ.speak(j[2]);
        KJ.modal(`<div style="text-align:center"><div class="ko" style="font-size:90px;font-weight:900;line-height:1">${j[0]}</div>
          <p><b>${E(j[1])}</b> · <span class="ko">${j[2]}</span> ${KJ.speakBtn(j[2])}</p><p class="muted">${E(j[3])}</p>
          <div class="card" style="margin-top:10px"><div class="ko" style="font-size:30px;font-weight:800">${j[4]} ${KJ.speakBtn(j[4])}</div><div class="muted">${E(j[5])}</div></div>
          <button class="btn ghost" style="margin-top:14px" onclick="KJ.closeModal()">Tutup</button></div>`);
      });
    }
    if (tab === "rakit") {
      const L = ["ㄱ", "ㄲ", "ㄴ", "ㄷ", "ㄸ", "ㄹ", "ㅁ", "ㅂ", "ㅃ", "ㅅ", "ㅆ", "ㅇ", "ㅈ", "ㅉ", "ㅊ", "ㅋ", "ㅌ", "ㅍ", "ㅎ"];
      const Vw = ["ㅏ", "ㅐ", "ㅑ", "ㅒ", "ㅓ", "ㅔ", "ㅕ", "ㅖ", "ㅗ", "ㅘ", "ㅙ", "ㅚ", "ㅛ", "ㅜ", "ㅝ", "ㅞ", "ㅟ", "ㅠ", "ㅡ", "ㅢ", "ㅣ"];
      const T = ["", "ㄱ", "ㄲ", "ㄳ", "ㄴ", "ㄵ", "ㄶ", "ㄷ", "ㄹ", "ㄺ", "ㄻ", "ㄼ", "ㄽ", "ㄾ", "ㄿ", "ㅀ", "ㅁ", "ㅂ", "ㅄ", "ㅅ", "ㅆ", "ㅇ", "ㅈ", "ㅊ", "ㅋ", "ㅌ", "ㅍ", "ㅎ"];
      hv.innerHTML = `<div class="card flash-wrap">
        <p class="muted small">Rumus Unicode: setiap blok = konsonan awal + vokal + (batchim). Coba gabungkan!</p>
        <div class="builder">
          <div><label class="lbl">Konsonan awal</label><select id="bi">${L.map((c, i) => `<option value="${i}" ${c === "ㅎ" ? "selected" : ""}>${c}</option>`).join("")}</select></div>
          <div><label class="lbl">Vokal</label><select id="bv">${Vw.map((c, i) => `<option value="${i}">${c}</option>`).join("")}</select></div>
          <div><label class="lbl">Batchim</label><select id="bt">${T.map((c, i) => `<option value="${i}" ${c === "ㄴ" ? "selected" : ""}>${c || "(tanpa)"}</option>`).join("")}</select></div>
        </div>
        <div class="syllable-out ko" id="bo">한</div>
        <div class="row" style="justify-content:center"><button class="btn grad" id="bs">🔊 Dengarkan</button><button class="btn ghost" id="br">🎲 Acak</button></div>
        <p class="small muted" style="text-align:center;margin-top:12px">Coba buat: 한 (h+a+n), 국 (g+u+k), 사랑 = 사 + 랑</p></div>`;
      const upd = () => { const ch = String.fromCharCode(0xAC00 + (+bi.value * 21 + +bv.value) * 28 + +bt.value); hv.querySelector("#bo").textContent = ch; return ch; };
      const bi = hv.querySelector("#bi"), bv = hv.querySelector("#bv"), bt = hv.querySelector("#bt");
      [bi, bv, bt].forEach(s => s.onchange = upd);
      hv.querySelector("#bs").onclick = () => KJ.speak(upd());
      hv.querySelector("#br").onclick = () => { bi.value = Math.floor(Math.random() * 19); bv.value = Math.floor(Math.random() * 21); bt.value = Math.random() < .5 ? 0 : Math.floor(Math.random() * 28); KJ.speak(upd()); };
    }
    if (tab === "batchim") {
      hv.innerHTML = `<div class="banner info">${E(H.batchimNote)}</div>
        <div class="grid g2">${H.batchim.map(b => `<div class="card"><h3 class="ko">${E(b.sound)}</h3><div class="muted small">Huruf: <span class="ko">${E(b.letters)}</span></div><div class="ko" style="margin-top:6px;font-size:17px">${E(b.ex)} ${KJ.speakBtn(b.ex.split("→")[0])}</div></div>`).join("")}</div>`;
    }
    if (tab === "aturan") {
      hv.innerHTML = `<div class="banner info">Aturan ini membuat bahasa Korea terdengar berbeda dari tulisannya — wajib untuk listening TOPIK. Klik 🔊 dan perhatikan bunyinya.</div>
        <div class="grid g2">${H.rules.map(r => `<div class="card"><h3>${E(r.name)}</h3><p class="muted small">${E(r.desc)}</p>
        ${r.ex.map(x => `<div class="word" style="margin-top:6px"><span class="ko"><b>${x[0]}</b> → ${x[1]}</span><span class="small muted">${E(x[2])}</span>${KJ.speakBtn(x[0])}</div>`).join("")}</div>`).join("")}</div>`;
    }
    if (tab === "kuis") {
      hv.innerHTML = `<div class="card flash-wrap" style="text-align:center"><div style="font-size:50px">🎯</div><h2>Kuis Hangul</h2>
        <p class="muted">20 soal campuran: bunyi huruf, membaca kata, dan mendengar. Skor 80%+ menyelesaikan tahap Hangul; 90%+ membuka badge Hangul Master.</p>
        <p>Skor terbaikmu: <b>${KJ.S.stats.hangulBest || 0}%</b></p><button class="btn grad lg" id="hq">Mulai kuis</button></div>`;
      hv.querySelector("#hq").onclick = function start() {
        KJ.runQuiz(hv, KJ.genHangulQuiz(20), { title: "Kuis Hangul", restart: start, onFinish: (r, t) => {
          const pct = Math.round(r / t * 100);
          if (pct > (KJ.S.stats.hangulBest || 0)) KJ.S.stats.hangulBest = pct;
          KJ.addXP(pct >= 80 ? 60 : 20, "Kuis Hangul"); KJ.checkBadges();
          return { msg: pct >= 80 ? "Tahap Hangul selesai! Level 1 terbuka 🎉" : "Butuh 80% untuk lulus tahap Hangul." };
        } });
      };
    }
  };

  // ---------------- GRAMMAR ----------------
  V.grammar = function (root, params) {
    const level = +(params[0] || Math.max(1, Math.min(6, KJ.currentLevel())));
    const list = KJ.grammarList(level);
    const done = list.filter(g => KJ.S.grammar[g.id]).length;
    root.innerHTML = `
      <div class="topbar"><div><h1>🧩 Grammar</h1><div class="sub">${KJ.allGrammar().length} pola · level 1–6</div></div>
        <div class="row"><button class="btn grad" id="gq">🎯 Kuis level ${level}</button><button class="btn soft" id="gs">🧱 Susun kalimat</button></div></div>
      <div class="tabs">${[1, 2, 3, 4, 5, 6].map(l => `<a class="tab ${l === level ? "active" : ""}" href="#/grammar/${l}">TOPIK ${l} <span class="chip">${KJ.grammarList(l).filter(g => KJ.S.grammar[g.id]).length}/${KJ.grammarList(l).length}</span></a>`).join("")}</div>
      <div class="card" style="margin-bottom:14px"><div class="row between"><b>${E(KJ.levelInfo[level].desc)}</b><span class="chip ok">${done}/${list.length} dikuasai</span></div>
      <div class="bar" style="margin-top:10px"><i style="width:${done / list.length * 100}%"></i></div>
      <input type="search" id="gsearch" placeholder="Cari pola atau arti… (mis. 'karena', '-는데')" style="margin-top:12px"></div>
      <div class="stack" id="glist"></div>`;
    const draw = (filter) => {
      const f = (filter || "").toLowerCase();
      root.querySelector("#glist").innerHTML = list.filter(g => !f || (g.pat + g.mean + g.ex + g.tr + g.note).toLowerCase().includes(f)).map(g => {
        const on = !!KJ.S.grammar[g.id];
        return `<div class="card gcard ${on ? "learned" : ""}">
          <div class="row between"><div><span class="pat ko">${E(g.pat)}</span> <span class="muted">— ${E(g.mean)}</span></div>
          <button class="btn sm ${on ? "good" : "soft"}" data-g="${E(g.id)}">${on ? "✓ Dikuasai" : "Tandai dikuasai"}</button></div>
          <div class="ex ko">${KJ.exHTML(g.ex)} ${KJ.speakBtn(g.ex)}</div>
          <div class="muted">${E(g.tr)}</div>
          ${g.note ? `<div class="small" style="margin-top:6px">💡 ${E(g.note)}</div>` : ""}</div>`;
      }).join("") || `<p class="muted">Tidak ditemukan.</p>`;
      root.querySelectorAll("[data-g]").forEach(b => b.onclick = () => {
        const id = b.dataset.g;
        if (KJ.S.grammar[id]) delete KJ.S.grammar[id];
        else { KJ.S.grammar[id] = Date.now(); KJ.bump("grammar"); KJ.addXP(10, "Grammar dikuasai"); }
        KJ.save(); V.grammar(root, [level]); root.querySelector("#gsearch").value = filter || ""; draw(filter);
      });
    };
    draw("");
    root.querySelector("#gsearch").oninput = e => draw(e.target.value);
    root.querySelector("#gq").onclick = function start() {
      KJ.runQuiz(root, KJ.genGrammarQuiz(level, 12), { title: "Kuis grammar TOPIK " + level, restart: start, backHash: "#/grammar/" + level });
    };
    root.querySelector("#gs").onclick = () => { location.hash = "#/games/susun/" + level; };
  };

  // ---------------- KOSAKATA ----------------
  V.vocab = function (root, params) {
    if (params[0] === "deck") return deckView(root, params[1]);
    if (params[0] === "study") return studyView(root, params[1]);
    const due = KJ.dueCards().length;
    const levels = [1, 2, 3, 4, 5, 6, 7];
    root.innerHTML = `
      <div class="topbar"><div><h1>📚 Kosakata</h1><div class="sub">${KJ.allWords().length} kata inti + kosakata buatanmu · flashcard pintar (spaced repetition)</div></div>
        <div class="row"><a class="btn grad" href="#/vocab/study/all">🔁 Review ${due ? `(${due})` : ""}</a></div></div>
      <div class="banner info">💡 <b>Cara kerja:</b> kartu yang kamu jawab "Mudah" muncul lagi beberapa hari kemudian, yang "Lagi" muncul lagi dalam 1 menit. Review sedikit tiap hari jauh lebih efektif daripada menghafal banyak sekaligus.</div>
      ${levels.map(l => {
        const decks = KJ.vocabDecks.filter(d => d.level === l);
        return `<h3 class="section-title">${l === 7 ? "🎤 Agency Track" : "TOPIK " + l} <span class="chip">${KJ.isUnlocked(l) ? "" : "🔒 "}${E(KJ.levelInfo[l].name)}</span></h3>
        <div class="grid g4">${decks.map(deckCard).join("")}</div>`;
      }).join("")}
      <h3 class="section-title">⭐ Kosakata Saya</h3>
      <div class="grid g2">
        ${KJ.S.custom.length ? deckCard(KJ.customDeck()) : `<div class="card muted">Belum ada. Tambahkan kata dari drama, lagu, atau konten idol yang kamu tonton!</div>`}
        <div class="card"><h3>➕ Tambah kata</h3>
          <div class="grid g2"><input type="text" id="cko" placeholder="Korea (mis. 설레다)" class="ko"><input type="text" id="cid" placeholder="Arti (mis. berdebar)"></div>
          <input type="text" id="cex" placeholder="Contoh kalimat (opsional)" class="ko" style="margin-top:8px">
          <div class="row" style="margin-top:10px"><button class="btn grad" id="cadd">Tambah</button><button class="btn ghost sm" id="cimp">Impor banyak (CSV)</button></div></div>
      </div>`;
    root.querySelectorAll("[data-deck]").forEach(el => el.onclick = () => location.hash = "#/vocab/deck/" + el.dataset.deck);
    root.querySelector("#cadd").onclick = () => {
      const ko = root.querySelector("#cko").value.trim(), id = root.querySelector("#cid").value.trim(), ex = root.querySelector("#cex").value.trim();
      if (!ko || !id) return KJ.toast("Isi kata Korea & artinya dulu");
      if (KJ.S.custom.some(w => w.ko === ko)) return KJ.toast("Kata itu sudah ada");
      KJ.S.custom.push({ ko, id, ex }); KJ.save(); KJ.addXP(2, "Kata baru ditambahkan"); V.vocab(root, []);
    };
    root.querySelector("#cimp").onclick = () => {
      KJ.modal(`<h2>Impor kosakata</h2><p class="muted small">Satu kata per baris: <code>korea,arti</code> atau <code>korea[TAB]arti</code> (bisa copy dari Google Sheets/Excel).</p>
        <textarea id="impt" class="ko" placeholder="설레다,berdebar&#10;무대,panggung" style="min-height:180px"></textarea>
        <div class="row" style="margin-top:10px"><button class="btn grad" id="impgo">Impor</button><button class="btn ghost" onclick="KJ.closeModal()">Batal</button></div>`);
      document.getElementById("impgo").onclick = () => {
        let n = 0;
        document.getElementById("impt").value.split("\n").forEach(line => {
          const parts = line.split(/\t|,|\|/); if (parts.length < 2) return;
          const ko = parts[0].trim(), id = parts.slice(1).join(", ").trim();
          if (ko && id && !KJ.S.custom.some(w => w.ko === ko)) { KJ.S.custom.push({ ko, id, ex: "" }); n++; }
        });
        KJ.save(); KJ.closeModal(); KJ.toast(n + " kata diimpor"); V.vocab(root, []);
      };
    };
  };
  function deckCard(d) {
    const ws = KJ.parseDeck(d), learned = ws.filter(w => KJ.isLearned(w.cid)).length, due = ws.filter(w => KJ.isDue(w.cid)).length;
    const pct = ws.length ? Math.round(learned / ws.length * 100) : 0;
    return `<div class="card deck" data-deck="${E(d.id)}"><div class="row between"><span class="d-ico">${d.icon}</span>${due ? `<span class="chip" style="background:var(--primary);color:#fff">${due} review</span>` : pct === 100 ? `<span class="chip ok">✓</span>` : ""}</div>
      <h3 style="margin-top:8px">${E(d.title)}</h3><div class="small muted">${learned}/${ws.length} kata</div><div class="bar" style="margin-top:8px"><i style="width:${pct}%"></i></div></div>`;
  }
  function deckView(root, id) {
    const d = KJ.deckById(id); if (!d) { location.hash = "#/vocab"; return; }
    const ws = KJ.parseDeck(d);
    root.innerHTML = `
      <div class="topbar"><div><a href="#/vocab" class="small">← Semua dek</a><h1>${d.icon} ${E(d.title)}</h1><div class="sub">${ws.length} kata · ${ws.filter(w => KJ.isLearned(w.cid)).length} sudah dipelajari</div></div></div>
      <div class="grid g4" style="margin-bottom:16px">
        <a class="btn grad lg" href="#/vocab/study/${E(d.id)}">🃏 Flashcard</a>
        <button class="btn soft lg" id="dq">🎯 Kuis</button>
        <button class="btn soft lg" id="dl">🎧 Listening</button>
        <a class="btn soft lg" href="#/games/match/${E(d.id)}">🎴 Match</a>
      </div>
      <div class="word-list">${ws.map(w => `<div class="word"><div><b class="ko">${E(w.ko)}</b><div class="small muted">${E(w.id)}</div>${w.ex ? `<div class="small ko">${E(w.ex)}</div>` : ""}</div>
        <div class="row" style="gap:4px;flex-wrap:nowrap">${KJ.isMastered(w.cid) ? "🌟" : KJ.isLearned(w.cid) ? "✅" : ""}${KJ.speakBtn(w.ko)}${d.id === "custom" ? `<button class="icon-btn" data-del="${E(w.ko)}" title="Hapus">🗑️</button>` : ""}</div></div>`).join("")}</div>`;
    const quiz = mode => function start() { KJ.runQuiz(root, KJ.genVocabQuiz(ws, 12, mode), { title: d.title, restart: start, backHash: "#/vocab/deck/" + d.id }); };
    root.querySelector("#dq").onclick = quiz("mix");
    root.querySelector("#dl").onclick = quiz("listen");
    root.querySelectorAll("[data-del]").forEach(b => b.onclick = () => {
      KJ.S.custom = KJ.S.custom.filter(w => w.ko !== b.dataset.del); delete KJ.S.cards["custom:" + b.dataset.del]; KJ.save(); deckView(root, id);
    });
  }

  // Sesi flashcard: kartu jatuh tempo dulu, lalu kartu baru
  function studyView(root, deckId) {
    const did = deckId === "all" ? null : deckId;
    const serius = KJ.S.settings.mode === "serius";
    let queue = KJ.shuffle(KJ.dueCards(did)).slice(0, serius ? 80 : 30);
    const newN = Math.max(0, (serius ? 15 : 7) - (deckId === "all" ? KJ.dayStat().newCards : 0));
    let fresh = did ? KJ.newCards(did, serius ? 15 : 8) : KJ.newCards(KJ.recommendDeck(), newN);
    queue = queue.concat(fresh);
    let done = 0;
    const title = did ? (KJ.deckById(did) || {}).title : "Review harian";
    function next() {
      if (!queue.length) {
        root.innerHTML = `<div class="card flash-wrap" style="text-align:center"><div style="font-size:60px">🎉</div><h2>Sesi selesai!</h2>
          <p class="muted">${done ? done + " kartu dilatih." : "Tidak ada kartu yang jatuh tempo sekarang."} Kartu berikutnya akan muncul sesuai jadwal.</p>
          <div class="row" style="justify-content:center"><a class="btn grad" href="#/vocab">Pilih dek lain</a><a class="btn ghost" href="#/home">Dashboard</a></div></div>`;
        if (done) KJ.confetti();
        return;
      }
      const w = queue[0], isNew = !KJ.S.cards[w.cid];
      root.innerHTML = `
        <div class="flash-wrap">
          <div class="row between small muted" style="margin-bottom:8px"><a href="${did ? "#/vocab/deck/" + did : "#/vocab"}">← ${E(title || "")}</a><span>Sisa ${queue.length} · selesai ${done}</span></div>
          <div class="card flash" id="fc">${isNew ? `<span class="chip" style="position:absolute;top:12px;left:12px;background:var(--primary-2);color:#fff">BARU</span>` : ""}
            <div class="front ko">${E(w.ko)}</div><div class="back" id="fb" style="visibility:hidden">${E(w.id)}</div>
            ${w.ex ? `<div class="small ko" id="fe" style="visibility:hidden;margin-top:6px">${E(w.ex)}</div>` : ""}
            <div class="hint">Ketuk kartu / tekan <span class="kbd">Spasi</span> untuk lihat arti</div></div>
          <div class="row" style="justify-content:center;margin-top:10px">${KJ.speakBtn(w.ko)}</div>
          <div class="rate" id="rt" style="visibility:hidden">
            <button class="btn bad" data-r="0">Lagi<small>${KJ.ivlLabel(w.cid, 0)}</small></button>
            <button class="btn warn" data-r="1">Sulit<small>${KJ.ivlLabel(w.cid, 1)}</small></button>
            <button class="btn good" data-r="2">Bagus<small>${KJ.ivlLabel(w.cid, 2)}</small></button>
            <button class="btn" data-r="3">Mudah<small>${KJ.ivlLabel(w.cid, 3)}</small></button>
          </div>
          <p class="small muted" style="text-align:center">Shortcut: <span class="kbd">1</span> <span class="kbd">2</span> <span class="kbd">3</span> <span class="kbd">4</span></p>
        </div>`;
      KJ.speak(w.ko);
      const reveal = () => { ["fb", "fe", "rt"].forEach(id => { const el = root.querySelector("#" + id); if (el) el.style.visibility = "visible"; }); };
      root.querySelector("#fc").onclick = reveal;
      root.querySelectorAll("[data-r]").forEach(b => b.onclick = () => rate(+b.dataset.r));
      KJ.keyHandler = e => {
        if (e.code === "Space") { e.preventDefault(); reveal(); }
        if (["Digit1", "Digit2", "Digit3", "Digit4"].includes(e.code) && root.querySelector("#rt").style.visibility === "visible") rate(+e.code.slice(-1) - 1);
      };
    }
    function rate(r) {
      const w = queue.shift(); const again = KJ.rateCard(w.cid, r); done++;
      if (again) queue.splice(Math.min(queue.length, 3), 0, w);
      next();
    }
    next();
  }

  // Dek yang disarankan untuk kata baru (dek pertama di level sekarang yang belum selesai)
  KJ.recommendDeck = function () {
    const lvl = Math.max(1, KJ.currentLevel());
    for (const l of [lvl, 1, 2, 3, 4, 5, 6, 7]) {
      const d = KJ.vocabDecks.find(d => d.level === l && KJ.parseDeck(d).some(w => !KJ.S.cards[w.cid]));
      if (d) return d.id;
    }
    return KJ.vocabDecks[0].id;
  };

  // ---------------- BOSS ----------------
  V.boss = function (root, params) {
    const level = +params[0];
    if (!level || level < 1 || level > 6) { location.hash = "#/map"; return; }
    const best = KJ.S.boss[level];
    root.innerHTML = `<div class="card flash-wrap" style="text-align:center;max-width:620px">
      <div style="font-size:80px">${["", "👾", "🐉", "🦂", "🧟", "🐲", "👹"][level]}</div>
      <h1 style="margin:0">Boss Battle · TOPIK ${level}</h1>
      <p class="muted">15 soal campuran (grammar, kosakata, listening, soal gaya TOPIK). Kamu punya <b>3 nyawa</b> ❤️❤️❤️. Jawab benar minimal <b>12</b> untuk mengalahkan boss dan membuka level berikutnya.</p>
      ${best ? `<p>Skor terbaik: <b>${best.best}/15</b> ${best.passed ? "· ✅ Sudah dikalahkan" : ""}</p>` : ""}
      <p class="small muted">Tips: kuasai grammar & dek kosakata level ini dulu (lihat Peta).</p>
      <button class="btn grad lg" id="bgo">⚔️ Mulai pertarungan</button></div>`;
    root.querySelector("#bgo").onclick = function start() {
      KJ.runQuiz(root, KJ.genBoss(level), { title: "Boss TOPIK " + level, boss: level, hearts: 3, restart: start, backHash: "#/map",
        onFinish: (r, t, hearts) => {
          const passed = r >= 12 && hearts > 0;
          const prev = KJ.S.boss[level] || { best: 0, passed: false };
          KJ.S.boss[level] = { best: Math.max(prev.best, r), passed: prev.passed || passed };
          KJ.save();
          if (passed && !prev.passed) KJ.addXP(200, "Boss TOPIK " + level + " dikalahkan!"); else KJ.addXP(20);
          KJ.checkBadges();
          return { passed, msg: passed ? (level < 6 ? "Level TOPIK " + (level + 1) + " terbuka! 🎉" : "Kamu menaklukkan semua boss! 👑") : "Pelajari lagi grammar & kosakata level ini, lalu tantang ulang." };
        } });
    };
  };
})();
