// =============================================================
// QUIZ ENGINE + generator soal (grammar, kosakata, hangul, boss)
// =============================================================
(function () {
  const E = KJ.esc;

  // q: { q, sub, passage, say, script, options[], answer, explain, listen }
  KJ.runQuiz = function (root, questions, opts) {
    opts = opts || {};
    let i = 0, right = 0, hearts = opts.hearts || 0, answered = false;
    const total = questions.length;
    const bossMax = total;
    function render() {
      if (i >= total || (opts.hearts && hearts <= 0)) return finish();
      const q = questions[i]; answered = false;
      const bossHtml = opts.boss ? `
        <div class="row between" style="margin-bottom:8px"><span class="hearts">${"❤️".repeat(hearts)}${"🤍".repeat(Math.max(0, opts.hearts - hearts))}</span><b>BOSS TOPIK ${opts.boss}</b></div>
        <div class="boss-face" id="bossFace">${["", "👾", "🐉", "🦂", "🧟", "🐲", "👹"][opts.boss] || "👾"}</div>
        <div class="boss-hp"><i style="width:${Math.max(0, 100 - right / Math.ceil(bossMax * 0.8) * 100)}%"></i></div>` : "";
      root.innerHTML = `
        <div class="card flash-wrap" style="max-width:640px">
          <div class="row between small muted"><span>${E(opts.title || "Kuis")}</span><span>${i + 1} / ${total} · ✅ ${right}</span></div>
          <div class="bar" style="margin:8px 0 14px"><i style="width:${i / total * 100}%"></i></div>
          ${bossHtml}
          ${q.passage ? `<div class="passage ko" style="margin-top:12px">${q.passageHTML || E(q.passage)}</div>` : ""}
          ${q.script ? `<div style="text-align:center;margin:14px 0"><button class="btn grad lg" id="playBtn">▶︎ Putar audio</button><div class="small muted" style="margin-top:6px">Boleh diputar ulang</div></div>` : ""}
          ${q.say && !q.script ? `<div style="text-align:center;margin:10px 0"><button class="btn grad lg" id="playBtn">🔊 Dengarkan</button></div>` : ""}
          <div class="quiz-q ko">${q.qHTML || E(q.q)}</div>
          ${q.sub ? `<div class="quiz-sub">${E(q.sub)}</div>` : ""}
          <div class="options">${q.options.map((o, k) => `<button class="opt ko" data-k="${k}">${E(o)}</button>`).join("")}</div>
          <div id="after"></div>
        </div>`;
      const play = root.querySelector("#playBtn");
      if (play) {
        const doPlay = () => q.script ? KJ.speakScript(q.script) : KJ.speak(q.say);
        play.onclick = doPlay; setTimeout(doPlay, 250);
      }
      root.querySelectorAll(".opt").forEach(b => b.onclick = () => choose(+b.dataset.k, b));
    }
    function choose(k, btn) {
      if (answered) return; answered = true;
      const q = questions[i], ok = k === q.answer;
      KJ.S.stats.quizTotal++;
      if (ok) { right++; KJ.S.stats.quizRight++; if (q.listen) KJ.S.stats.listenRight++; btn.classList.add("correct"); }
      else {
        btn.classList.add("wrong");
        root.querySelectorAll(".opt")[q.answer].classList.add("correct");
        if (opts.hearts) hearts--;
      }
      KJ.bump("quiz"); if (q.listen) KJ.bump("listen");
      if (ok) KJ.addXP(3);
      if (opts.boss && ok) { const f = root.querySelector("#bossFace"); if (f) { f.classList.add("hit"); setTimeout(() => f.classList.remove("hit"), 250); } }
      if (q.onAnswer) q.onAnswer(ok);
      const after = root.querySelector("#after");
      const speakBack = q.speakAfter ? `<button class="btn soft sm" data-say="${KJ.attr(q.speakAfter)}">🔊 Dengar</button>` : "";
      after.innerHTML = `
        ${q.explain || speakBack ? `<div class="explain">${ok ? "✅ Benar! " : "❌ Belum tepat. "}${q.explain ? E(q.explain) : ""} ${speakBack}</div>` : ""}
        ${q.script ? `<details class="acc" style="margin-top:10px"><summary>Lihat transkrip</summary><div class="passage ko" style="margin-top:8px">${E(q.script)}</div></details>` : ""}
        <button class="btn grad block" id="nextBtn" style="margin-top:14px">${i + 1 >= total ? "Lihat hasil" : "Lanjut →"}</button>`;
      const nb = after.querySelector("#nextBtn");
      nb.onclick = () => { i++; render(); };
      nb.focus({ preventScroll: true });
    }
    function finish() {
      if ("speechSynthesis" in window) speechSynthesis.cancel();
      const pct = Math.round(right / total * 100);
      const res = opts.onFinish ? opts.onFinish(right, total, hearts) : null;
      const passed = res && res.passed;
      root.innerHTML = `
        <div class="card flash-wrap" style="text-align:center">
          <div style="font-size:64px">${opts.boss ? (passed ? "🏆" : "💀") : pct >= 80 ? "🌟" : pct >= 50 ? "👍" : "💪"}</div>
          <h2>${opts.boss ? (passed ? "Boss dikalahkan!" : "Boss menang kali ini…") : "Selesai!"}</h2>
          <p style="font-size:34px;font-weight:900;margin:4px 0">${right} / ${total}</p>
          <p class="muted">${res && res.msg ? E(res.msg) : pct >= 80 ? "Mantap! 잘했어요!" : "Ulangi lagi — pengulangan adalah kunci. 다시 해 봐요!"}</p>
          <div class="row" style="justify-content:center;margin-top:12px">
            <button class="btn grad" id="againBtn">Ulangi</button>
            ${opts.backHash ? `<a class="btn ghost" href="${opts.backHash}">Kembali</a>` : ""}
          </div>
        </div>`;
      if (passed || (!opts.boss && pct >= 80)) KJ.confetti();
      root.querySelector("#againBtn").onclick = () => opts.restart ? opts.restart() : KJ.router();
      KJ.save();
    }
    render();
  };

  // ---------- Generator soal ----------
  function opts4(correct, pool, key) {
    const others = KJ.shuffle(pool.filter(p => p[key] !== correct[key])).slice(0, 3);
    const options = KJ.shuffle([correct].concat(others));
    return { options: options.map(o => o[key]), answer: options.indexOf(correct) };
  }

  KJ.genGrammarQuiz = function (level, n) {
    const list = KJ.grammarList(level); if (list.length < 4) return [];
    return KJ.sample(list, Math.min(n, list.length)).map((g, idx) => {
      if (idx % 2 === 0) {
        const o = opts4(g, list, "mean");
        return { q: g.pat, sub: "Apa arti pola grammar ini?", options: o.options, answer: o.answer, explain: g.ex.replace(/[{}]/g, "") + " — " + g.tr, speakAfter: g.ex };
      }
      const o = opts4(g, list, "pat");
      return { q: "Grammar apa yang dipakai di bagian yang ditandai?", qHTML: "Grammar apa yang dipakai di bagian yang ditandai?", passage: KJ.exPlain(g.ex), passageHTML: KJ.exHTML(g.ex), sub: "", options: o.options, answer: o.answer, explain: g.tr + " (" + g.mean + ")", speakAfter: g.ex };
    });
  };

  KJ.genVocabQuiz = function (words, n, mode) {
    if (words.length < 4) return [];
    const pool = words.length >= 8 ? words : words.concat(KJ.allWords(1));
    return KJ.sample(words, Math.min(n, words.length)).map((w, idx) => {
      const m = mode === "mix" ? ["ko", "id", "listen"][idx % 3] : mode;
      if (m === "id") { const o = opts4(w, pool, "ko"); return { q: w.id, sub: "Pilih bahasa Koreanya", options: o.options, answer: o.answer, speakAfter: w.ko }; }
      if (m === "listen") { const o = opts4(w, pool, "id"); return { q: "Apa arti kata yang kamu dengar?", say: w.ko, listen: true, options: o.options, answer: o.answer, explain: w.ko + " = " + w.id }; }
      const o = opts4(w, pool, "id"); return { q: w.ko, sub: "Apa artinya?", options: o.options, answer: o.answer, speakAfter: w.ko };
    });
  };

  KJ.genHangulQuiz = function (n) {
    const H = KJ.hangul;
    const jamo = H.consonants.concat(H.doubleConsonants, H.vowels, H.compoundVowels).map(j => ({ ch: j[0], rom: j[1] }));
    const words = H.readingWords.map(w => ({ ko: w[0], id: w[1] }));
    const qs = [];
    for (let k = 0; k < n; k++) {
      const t = k % 3;
      if (t === 0) { const j = jamo[Math.floor(Math.random() * jamo.length)]; const o = opts4(j, jamo, "rom"); qs.push({ q: j.ch, sub: "Bunyinya apa?", options: o.options, answer: o.answer, speakAfter: j.ch === "ㅇ" ? "이응" : j.ch }); }
      else if (t === 1) { const w = words[Math.floor(Math.random() * words.length)]; const o = opts4(w, words, "id"); qs.push({ q: w.ko, sub: "Baca kata ini — apa artinya?", options: o.options, answer: o.answer, speakAfter: w.ko }); }
      else { const w = words[Math.floor(Math.random() * words.length)]; const o = opts4(w, words, "ko"); qs.push({ q: "Kata mana yang kamu dengar?", say: w.ko, listen: true, options: o.options, answer: o.answer, explain: w.ko + " = " + w.id }); }
    }
    return qs;
  };

  KJ.genBoss = function (level) {
    const g = KJ.genGrammarQuiz(level, 8);
    const w = KJ.genVocabQuiz(KJ.allWords(level), 7, "mix");
    const prac = KJ.practice.filter(p => p[0] === level).map(KJ.practiceToQ);
    return KJ.shuffle(KJ.shuffle(g.concat(w)).slice(0, 15 - Math.min(3, prac.length)).concat(KJ.sample(prac, 3)));
  };

  KJ.practiceToQ = function (p) {
    const [level, type, instr, text, options, answer, explain] = p;
    return type === "L"
      ? { q: instr, script: text, listen: true, options, answer, explain }
      : { q: instr, passage: text, options, answer, explain };
  };
})();
