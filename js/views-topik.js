// =============================================================
// VIEW: TOPIK Center — info, jadwal, strategi, menulis, latihan soal
// =============================================================
(function () {
  const E = KJ.esc, V = KJ.views = KJ.views || {};
  const LIMITS = { "51": [0, 0], "52": [0, 0], "53": [200, 300], "54": [600, 700] };

  V.topik = function (root, params) {
    const T = KJ.topik, tab = params[0] || "info";
    const tabs = [["info", "Info & skor"], ["jadwal", "Jadwal 2027"], ["strategi", "Strategi soal"], ["menulis", "Latihan menulis"], ["latihan", "Bank soal"]];
    root.innerHTML = `<div class="topbar"><div><h1>📝 TOPIK Center</h1><div class="sub">${E(T.updated)} · selalu cek ulang di topik.go.kr</div></div></div>
      <div class="tabs">${tabs.map(t => `<a class="tab ${t[0] === tab ? "active" : ""}" href="#/topik/${t[0]}">${t[1]}</a>`).join("")}</div><div id="tv"></div>`;
    const tv = root.querySelector("#tv");
    if (tab === "info") info(tv);
    if (tab === "jadwal") jadwal(tv);
    if (tab === "strategi") strategi(tv);
    if (tab === "menulis") menulis(tv, params[1]);
    if (tab === "latihan") latihan(tv);
  };

  function info(tv) {
    const T = KJ.topik;
    tv.innerHTML = `<div class="card tbl-wrap"><table class="tbl"><tr><th>Ujian</th><th>Level</th><th>Bagian</th><th>Skor</th><th>Batas lulus</th></tr>
      ${T.structure.map(s => `<tr><td><b>${E(s.name)}</b></td><td>${E(s.levels)}</td><td>${E(s.parts)}</td><td>${E(s.score)}</td><td>${E(s.pass)}</td></tr>`).join("")}</table></div>
      <div class="card stack" style="margin-top:14px"><h2>Catatan penting</h2>${T.notes.map(n => `<p style="margin:0">• ${E(n)}</p>`).join("")}</div>
      <div class="card" style="margin-top:14px"><h2>Bobot soal menulis TOPIK II</h2>
        <div class="grid g4">${T.writing.map(w => `<div class="stat"><b>${w.pts}</b><span>Soal ${w.no}</span></div>`).join("")}</div>
        <p class="small muted">Soal 51–52 untuk mengamankan level 3, soal 53 penting untuk level 4, soal 54 menentukan level 5–6.</p></div>`;
  }

  function jadwal(tv) {
    const S = KJ.topik.schedule2027;
    const tbl = (title, rows) => `<div class="card tbl-wrap" style="margin-top:14px"><h2>${title}</h2><table class="tbl"><tr><th>Ujian</th><th>Tanggal</th><th>Daftar (Korea)</th><th>Hasil</th><th>Lokasi</th></tr>
      ${rows.map(r => `<tr>${r.map(c => `<td>${E(c)}</td>`).join("")}</tr>`).join("")}</table></div>`;
    tv.innerHTML = `<div class="banner">${E(S.note)}</div>${tbl("TOPIK PBT (kertas)", S.pbt)}${tbl("TOPIK IBT (komputer)", S.ibt)}${tbl("TOPIK Speaking", S.speaking)}`;
  }

  function strategi(tv) {
    const Q = KJ.topik.questionTypes;
    const tbl = (title, rows) => `<div class="card tbl-wrap" style="margin-top:14px"><h2>${title}</h2><table class="tbl"><tr><th>No.</th><th>Tipe soal</th><th>Strategi</th></tr>
      ${rows.map(r => `<tr><td><b>${E(r[0])}</b></td><td>${E(r[1])}</td><td>${E(r[2])}</td></tr>`).join("")}</table></div>`;
    tv.innerHTML = `<div class="banner info">Peta ini untuk TOPIK II versi kertas (50 soal listening, 50 soal reading). Versi IBT memakai tipe soal serupa dengan jumlah lebih sedikit.</div>
      ${tbl("🎧 Listening (듣기)", Q.listening)}${tbl("📖 Reading (읽기)", Q.reading)}`;
  }

  function menulis(tv, which) {
    const T = KJ.topik;
    if (!which) {
      tv.innerHTML = `<div class="grid g2">${T.writing.map(w => `<div class="card"><div class="row between"><h2>Soal ${w.no}</h2><span class="chip">${w.pts} poin</span></div><h3>${E(w.title)}</h3>
        <ul class="small" style="padding-left:18px">${w.tips.map(t => `<li>${E(t)}</li>`).join("")}</ul>
        ${w.phrases ? `<details class="acc"><summary>Frasa template</summary>${w.phrases.map(p => `<div class="ko small" style="margin-top:6px">• ${E(p)}</div>`).join("")}</details>` : ""}
        <a class="btn grad sm" href="#/topik/menulis/${w.no}" style="margin-top:12px">✍️ Latihan soal ${w.no}</a></div>`).join("")}</div>
        <div class="card" style="margin-top:14px"><h2>Aturan 원고지 (kertas kotak)</h2>${T.wongojiRules.map(r => `<p class="small" style="margin:4px 0">• ${E(r)}</p>`).join("")}</div>
        ${KJ.S.writings.length ? `<h3 class="section-title">📂 Tulisan tersimpan (${KJ.S.writings.length})</h3>${KJ.S.writings.slice().reverse().map(w => `<details class="acc"><summary>Soal ${E(w.no)} · ${w.chars} huruf · ${new Date(w.ts).toLocaleDateString("id-ID")}</summary><div class="model ko" style="margin-top:8px">${E(w.text)}</div></details>`).join("")}` : ""}`;
      return;
    }
    const p = T.writingPrompts.find(x => x.no === which); if (!p) { location.hash = "#/topik/menulis"; return; }
    const [min, max] = LIMITS[which];
    tv.innerHTML = `<a href="#/topik/menulis" class="small">← Semua soal menulis</a>
      <div class="card" style="margin-top:8px"><h2>Soal ${which}</h2><div class="passage ko">${E(p.prompt)}</div></div>
      <div class="card" style="margin-top:14px">
        <div class="row between"><b>Jawabanmu</b><span class="counter" id="cnt">0 huruf</span></div>
        <textarea id="wt" class="ko" placeholder="${which === "51" || which === "52" ? "ㄱ: …&#10;ㄴ: …" : "Tulis dengan gaya -다 …"}" style="margin-top:8px"></textarea>
        <p class="small muted">${max ? `Target ${min}–${max} huruf (spasi ikut dihitung, seperti di 원고지).` : "Jawab singkat 1 kalimat per kurung."} Draf tersimpan otomatis.</p>
        <div class="row"><button class="btn grad" id="ws">💾 Simpan tulisan (+40 XP)</button><button class="btn ghost" id="wm">👀 Lihat contoh/kerangka</button></div>
        <div id="wmod"></div></div>
      <div class="card" style="margin-top:14px"><h3>Checklist sebelum submit</h3>
        ${["Semua bagian/pertanyaan dalam soal sudah dijawab", "Gaya -다 konsisten (untuk 52–54)", "Tidak ada bahasa lisan (진짜, 너무, 그래서 di awal kalimat)", "Jumlah huruf sesuai target", "Ada penghubung antarparagraf (먼저, 또한, 따라서, 결론적으로)"].map(c => `<label class="task"><input type="checkbox"><span>${E(c)}</span></label>`).join("")}</div>`;
    const ta = tv.querySelector("#wt"), cnt = tv.querySelector("#cnt"), dkey = "kj_draft_" + which;
    try { ta.value = localStorage.getItem(dkey) || ""; } catch (e) { }
    const upd = () => {
      const n = ta.value.replace(/\n/g, "").length;
      cnt.textContent = n + " huruf";
      cnt.className = "counter " + (!max ? "" : n < min ? "low" : n > max ? "over" : "ok");
      try { localStorage.setItem(dkey, ta.value); } catch (e) { }
    };
    ta.oninput = upd; upd();
    tv.querySelector("#ws").onclick = () => {
      const text = ta.value.trim(); if (text.length < 10) return KJ.toast("Tulisanmu masih terlalu pendek");
      KJ.S.writings.push({ no: which, text, chars: text.replace(/\n/g, "").length, ts: Date.now() });
      try { localStorage.removeItem(dkey); } catch (e) { }
      KJ.save(); KJ.addXP(40, "Tulisan disimpan"); KJ.checkBadges(); location.hash = "#/topik/menulis";
    };
    tv.querySelector("#wm").onclick = () => { tv.querySelector("#wmod").innerHTML = `<div class="model ko" style="margin-top:12px">${E(p.model)}</div><p class="small muted">Contoh ini buatan sendiri, bukan kunci resmi. Untuk koreksi detail, minta bantuan tutor atau penutur asli.</p>`; };
  }

  function latihan(tv) {
    const P = KJ.practice;
    const counts = l => P.filter(p => p[0] === l).length;
    tv.innerHTML = `<div class="banner info">Soal latihan ini buatan sendiri dengan gaya TOPIK. Soal listening dibacakan suara browser (pria/wanita dibedakan nadanya). Untuk simulasi asli, kerjakan juga paket soal resmi yang dipublikasikan di topik.go.kr.</div>
      <div class="grid g3">
        <div class="card"><h2>🎲 Mock mini</h2><p class="muted small">10 soal acak dari semua level</p><button class="btn grad" id="mock">Mulai</button></div>
        ${[1, 2, 3, 4, 5, 6].filter(l => counts(l)).map(l => `<div class="card"><h2>TOPIK ${l}</h2><p class="muted small">${counts(l)} soal</p><button class="btn soft" data-pl="${l}">Kerjakan</button></div>`).join("")}
      </div>`;
    const run = (qs, title) => function start() { KJ.runQuiz(tv, KJ.shuffle(qs).map(KJ.practiceToQ), { title, restart: start, backHash: "#/topik/latihan", onFinish: (r) => { KJ.addXP(r * 2, title); return {}; } }); };
    tv.querySelector("#mock").onclick = run(KJ.sample(P, 10), "Mock mini");
    tv.querySelectorAll("[data-pl]").forEach(b => b.onclick = run(P.filter(p => p[0] === +b.dataset.pl), "Latihan TOPIK " + b.dataset.pl));
  }
})();
