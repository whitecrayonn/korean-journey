// =============================================================
// VIEWS: Dashboard, Peta Perjalanan, Agency, Sumber, Pengaturan
// =============================================================
(function () {
  const E = KJ.esc, V = KJ.views = KJ.views || {};
  const DAY = 86400000;

  // ---------- Langkah berikutnya ----------
  KJ.nextSteps = function () {
    const lvl = KJ.currentLevel(), out = [];
    if (lvl === 0) {
      out.push(["🔤", "Mulai dari Hangul", "Kenali 40 huruf Korea, lalu lulus kuis Hangul (80%).", "#/hangul"]);
      out.push(["🎯", "Kuis Hangul", "Skor terbaik: " + (KJ.S.stats.hangulBest || 0) + "%", "#/hangul/kuis"]);
      return out;
    }
    const due = KJ.dueCards().length;
    if (due) out.push(["🔁", "Review " + due + " kartu", "Kartu yang jatuh tempo hari ini — jangan sampai menumpuk.", "#/vocab/study/all"]);
    if (lvl <= 6) {
      const g = KJ.grammarList(lvl).find(x => !KJ.S.grammar[x.id]);
      if (g) out.push(["🧩", "Grammar: " + g.pat, g.mean + " · TOPIK " + lvl, "#/grammar/" + lvl]);
      const deck = KJ.vocabDecks.find(d => d.level === lvl && KJ.parseDeck(d).some(w => !KJ.isLearned(w.cid)));
      if (deck) out.push([deck.icon, "Dek: " + deck.title, "Pelajari kata baru di level " + lvl, "#/vocab/deck/" + deck.id]);
      const st = KJ.stages.find(s => s.level === lvl), t = st && st.tasks.find(t => !KJ.S.tasks[t[0]]);
      if (t) out.push(["✅", "Misi skill", t[1], "#/map"]);
      const p = KJ.levelProgress(lvl);
      out.push(["⚔️", "Boss TOPIK " + lvl, p.pct >= 60 ? "Kamu sudah siap menantang boss!" : "Disarankan setelah progres level ≥ 60% (sekarang " + p.pct + "%)", "#/boss/" + lvl]);
    } else {
      out.push(["🎤", "Agency Track", "Siapkan CV, 자기소개서, dan wawancara.", "#/agency"]);
    }
    return out.slice(0, 4);
  };

  // ---------- Estimasi ----------
  KJ.eta = function () {
    const target = +KJ.S.settings.targetLevel || 5, cur = KJ.currentLevel();
    let hours = 0;
    for (let l = cur; l <= target; l++) {
      const h = KJ.hoursPerLevel[l] || 200;
      hours += l === cur ? h * (1 - KJ.levelProgress(l).pct / 100) : h;
    }
    const avg = Math.max(15, KJ.avgMinutes(14));
    const days = Math.ceil(hours * 60 / avg);
    const date = new Date(Date.now() + days * DAY);
    let need = null, left = null;
    if (KJ.S.settings.targetDate) {
      left = Math.ceil((new Date(KJ.S.settings.targetDate) - Date.now()) / DAY);
      if (left > 0) need = Math.ceil(hours * 60 / left);
    }
    return { hours: Math.round(hours), avg: Math.round(avg), days, date, need, left, target };
  };

  // ---------- DASHBOARD ----------
  V.home = function (root) {
    const S = KJ.S, r = KJ.rank(), streak = KJ.streakAlive(), lvl = KJ.currentLevel();
    const q = KJ.quotes[new Date().getDate() % KJ.quotes.length];
    const eta = KJ.eta(), quests = KJ.questList();
    const fmt = d => d.toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });
    // heatmap 12 minggu
    const cells = []; const start = new Date(); start.setDate(start.getDate() - 83 - start.getDay());
    for (let i = 0; i < 84 + new Date().getDay() + 1; i++) {
      const d = new Date(start.getTime() + i * DAY), k = KJ.dkey(d), x = S.xpLog[k] || 0;
      const l = x === 0 ? 0 : x < 30 ? 1 : x < 80 ? 2 : x < 160 ? 3 : 4;
      cells.push(`<i data-l="${l}" title="${k}: ${x} XP · ${KJ.minutesOn(k)} mnt"></i>`);
    }
    root.innerHTML = `
      <div class="hero">
        <div class="row between">
          <div><div class="muted small">${S.settings.name ? "안녕하세요, " + E(S.settings.name) + "!" : "안녕하세요!"} · Mode ${S.settings.mode === "serius" ? "Serius 🔥" : "Kilat ⚡"}</div>
            <h2 class="ko">${r.cur[1]} <span style="font-weight:600;font-size:16px">· ${r.cur[2]}</span></h2>
            <div class="muted small">${r.next ? `${S.xp} / ${r.next[0]} XP menuju <span class="ko">${r.next[1]}</span>` : S.xp + " XP — rank tertinggi!"}</div></div>
          <div style="text-align:right"><div style="font-size:34px;font-weight:900">🔥 ${streak}</div><div class="muted small">hari streak</div></div>
        </div>
        <div class="bar" style="margin:12px 0 10px"><i style="width:${r.pct}%"></i></div>
        <div class="ko" style="font-weight:700">"${E(q[0])}"</div><div class="muted small">${E(q[1])}</div>
      </div>

      <div class="grid g4" style="margin-top:16px">
        <div class="card stat"><b>${KJ.levelInfo[lvl].name}</b><span>Tahap sekarang</span></div>
        <div class="card stat"><b>${KJ.learnedCount()}</b><span>Kata dipelajari</span></div>
        <div class="card stat"><b>${Object.keys(S.grammar).length}</b><span>Grammar dikuasai</span></div>
        <div class="card stat"><b>${KJ.totalHours().toFixed(1)}</b><span>Jam belajar · hari ini ${KJ.minutesOn(KJ.today())} mnt</span></div>
      </div>

      <div class="grid g2" style="margin-top:16px">
        <div class="card"><h2>👉 Langkah berikutnya</h2>
          ${KJ.nextSteps().map(s => `<a class="quest" href="${s[3]}" style="text-decoration:none;color:inherit"><div class="q-ico">${s[0]}</div><div class="q-body"><b class="ko">${E(s[1])}</b><div class="small muted">${E(s[2])}</div></div><span>›</span></a>`).join("")}
        </div>
        <div class="card"><div class="row between"><h2>🎯 Misi harian</h2><a class="small" href="#/settings">Ganti mode</a></div>
          ${quests.map(x => `<div class="quest ${x.done ? "done" : ""}"><div class="q-ico">${x.done ? "✅" : x.ico}</div><div class="q-body"><b>${E(x.label)}</b><div class="bar" style="margin-top:6px"><i style="width:${x.have / x.need * 100}%"></i></div></div><span class="small muted">${x.have}/${x.need}</span></div>`).join("")}
          <p class="small muted" style="margin:8px 0 0">Selesaikan semua → bonus ${S.settings.mode === "serius" ? 80 : 40} XP ${KJ.dayStat().questBonus ? "✅ sudah didapat" : ""}</p>
        </div>
      </div>

      <div class="grid g2" style="margin-top:16px">
        <div class="card"><h2>📅 Estimasi siap TOPIK ${eta.target}</h2>
          <p style="margin:4px 0">Sisa ±<b>${eta.hours} jam</b> belajar. Dengan rata-rata <b>${eta.avg} menit/hari</b> (14 hari terakhir, minimal dihitung 15), kamu diperkirakan siap sekitar <b>${fmt(eta.date)}</b>.</p>
          ${eta.need ? `<div class="banner ${eta.need <= eta.avg ? "info" : ""}" style="margin:10px 0 0">${eta.need <= eta.avg ? "✅ On track untuk target " : "⚠️ Untuk mengejar target "}${fmt(new Date(S.settings.targetDate))} kamu perlu ±<b>${eta.need} menit/hari</b>.</div>` : `<p class="small muted">Atur tanggal target ujian di <a href="#/settings">Pengaturan</a> untuk melihat kebutuhan menit per hari.</p>`}
          <p class="small muted" style="margin-bottom:0">Patokan: ±200 jam per level (standar lembaga bahasa kampus Korea).</p>
        </div>
        <div class="card"><h2>🗓️ Aktivitas 12 minggu</h2><div class="heat">${cells.join("")}</div>
          <p class="small muted" style="margin-bottom:0">Streak terbaik: ${S.streak.best} hari · Total ${S.xp} XP</p></div>
      </div>

      <h3 class="section-title">🏅 Badge (${Object.keys(S.badges).length}/${KJ.badges.length})</h3>
      <div class="badge-grid">${KJ.badges.map(b => `<div class="badge ${S.badges[b[0]] ? "got" : ""}" title="${E(b[3])}"><div class="b-ico">${b[1]}</div><b>${E(b[2])}</b><span>${E(b[3])}</span></div>`).join("")}</div>`;
  };

  // ---------- PETA PERJALANAN ----------
  V.map = function (root) {
    const cur = KJ.currentLevel();
    root.innerHTML = `
      <div class="topbar"><div><h1>🗺️ Peta Perjalanan</h1><div class="sub">Dari nol sampai TOPIK 6 + persiapan kerja di agensi</div></div></div>
      <div class="banner info">Setiap level: kuasai grammar ➜ pelajari dek kosakata ➜ selesaikan misi skill ➜ kalahkan <b>Boss</b> (12/15 benar) untuk membuka level berikutnya.</div>
      <div id="stages">${KJ.stages.map((st, i) => {
        const p = KJ.levelProgress(st.level), done = KJ.stageDone(st.level), unlocked = KJ.isUnlocked(st.level);
        const cls = done ? "done" : st.level === cur ? "current" : !unlocked ? "locked" : "";
        return `<div class="stage ${cls}">${i < KJ.stages.length - 1 ? '<div class="stage-line"></div>' : ""}
          <div class="stage-dot">${unlocked ? st.emoji : "🔒"}</div>
          <div class="stage-body"><div class="card">
            <div class="row between"><div><h2>${E(st.title)}</h2><div class="small muted">${E(KJ.levelInfo[st.level].desc)}</div></div>
              <div class="ring" style="--p:${p.pct};--c:${KJ.levelInfo[st.level].color}"><span>${p.pct}%</span></div></div>
            <details ${st.level === cur ? "open" : ""} style="margin-top:10px"><summary class="small" style="cursor:pointer;font-weight:700">Detail tahap</summary>
              <div class="grid g2" style="margin-top:10px">
                <div><b class="small">Target kemampuan</b><ul class="small" style="margin:6px 0;padding-left:18px">${st.goals.map(g => `<li>${E(g)}</li>`).join("")}</ul>
                  <div class="small muted">${p.gTotal ? `Grammar ${p.gDone}/${p.gTotal} · ` : ""}${p.wTotal ? `Kata ${p.wDone}/${p.wTotal} · ` : ""}Misi ${p.tDone}/${p.tTotal}</div></div>
                <div><b class="small">Misi skill</b>${st.tasks.map(t => `<label class="task ${KJ.S.tasks[t[0]] ? "done" : ""}"><input type="checkbox" data-t="${E(t[0])}" ${KJ.S.tasks[t[0]] ? "checked" : ""}><span>${E(t[1])}</span></label>`).join("")}</div>
              </div>
              <div class="row" style="margin-top:10px">
                ${st.level === 0 ? `<a class="btn grad sm" href="#/hangul">Belajar Hangul</a><a class="btn soft sm" href="#/hangul/kuis">Kuis Hangul</a>` : ""}
                ${st.level >= 1 && st.level <= 6 ? `<a class="btn grad sm" href="#/grammar/${st.level}">Grammar</a><a class="btn soft sm" href="#/vocab">Kosakata</a><a class="btn ${p.pct >= 60 ? "warn" : "ghost"} sm" href="#/boss/${st.level}">⚔️ Boss ${KJ.S.boss[st.level] && KJ.S.boss[st.level].passed ? "✓" : ""}</a>` : ""}
                ${st.level === 7 ? `<a class="btn grad sm" href="#/agency">Buka Agency Track</a>` : ""}
              </div>
            </details>
          </div></div></div>`;
      }).join("")}</div>`;
    root.querySelectorAll("[data-t]").forEach(cb => cb.onchange = () => {
      const id = cb.dataset.t;
      if (cb.checked) { KJ.S.tasks[id] = Date.now(); KJ.bump("task"); KJ.addXP(15, "Misi selesai"); }
      else delete KJ.S.tasks[id];
      KJ.save(); KJ.checkBadges(); V.map(root);
    });
  };

  // ---------- AGENCY ----------
  V.agency = function (root, params) {
    const A = KJ.agency, tab = params[0] || "realita";
    const tabs = [["realita", "Realita"], ["wawancara", "Wawancara"], ["jasoseo", "자기소개서"], ["email", "Email bisnis"], ["visa", "Visa & lowongan"], ["kosakata", "Kosakata"]];
    root.innerHTML = `<div class="topbar"><div><h1>🎤 Agency Track</h1><div class="sub">Persiapan kerja sebagai staf di agensi entertainment Korea</div></div></div>
      ${KJ.isUnlocked(7) ? "" : `<div class="banner">🔒 Disarankan setelah TOPIK 3. Kamu tetap boleh mengintip materinya sekarang.</div>`}
      <div class="tabs">${tabs.map(t => `<a class="tab ${t[0] === tab ? "active" : ""}" href="#/agency/${t[0]}">${t[1]}</a>`).join("")}</div><div id="av"></div>`;
    const av = root.querySelector("#av");
    if (tab === "realita") av.innerHTML = `<div class="card stack">${A.reality.map(x => `<p style="margin:0">• ${E(x)}</p>`).join("")}</div>
      <div class="card" style="margin-top:14px"><h3>Misi Agency</h3><p class="small muted">Centang di Peta Perjalanan › Agency Track.</p>${KJ.stages.find(s => s.level === 7).tasks.map(t => `<div class="small">${KJ.S.tasks[t[0]] ? "✅" : "⬜"} ${E(t[1])}</div>`).join("")}</div>`;
    if (tab === "wawancara") av.innerHTML = `<div class="banner info">Latihan: baca pertanyaan, dengarkan, jawab keras-keras (rekam di HP), lalu bandingkan dengan contoh/tips.</div>
      ${A.interview.map((q, i) => `<details class="acc"><summary><span class="ko">${i + 1}. ${E(q[0])}</span></summary>
        <div class="row" style="margin-top:8px">${KJ.speakBtn(q[0])}<span class="muted">${E(q[1])}</span></div>
        <div class="explain ko">${E(q[2])} ${/[가-힣]{4}/.test(q[2]) ? KJ.speakBtn(q[2]) : ""}</div></details>`).join("")}`;
    if (tab === "jasoseo") av.innerHTML = `<div class="banner info">자기소개서 biasanya 4 bagian, masing-masing 500–1.000 huruf. Ganti ○○ dengan pengalamanmu sendiri.</div>
      <div class="grid g2">${A.jasoseo.map(j => `<div class="card"><h3 class="ko">${E(j[0])}</h3><div class="small muted">${E(j[1])}</div><p class="ko" style="margin-bottom:0">${E(j[2])}</p></div>`).join("")}</div>`;
    if (tab === "email") av.innerHTML = `<div class="card"><h3>Contoh email bisnis</h3><div class="model ko">${E(A.emailSample)}</div>
      <p class="small muted">Pola wajib: salam & identitas → 다름이 아니라 (maksud) → permintaan → terima kasih → 드림.</p><a class="btn soft sm" href="#/vocab/deck/ag-business">Dek bahasa bisnis</a></div>`;
    if (tab === "visa") av.innerHTML = `<div class="grid g2"><div class="card"><h3>Jalur visa</h3>${A.visa.map(v => `<p><b>${E(v[0])}</b><br><span class="small">${E(v[1])}</span></p>`).join("")}<p class="small muted">Aturan visa & gaji minimum berubah tiap tahun — cek Korea Visa Portal/HiKorea sebelum melamar.</p></div>
      <div class="card"><h3>Tempat cari lowongan</h3>${A.jobSites.map(s => `<p style="margin:6px 0">• ${/^https?:/.test(s[1]) ? `<a href="${E(s[1])}" target="_blank" rel="noopener">${E(s[0])}</a>` : `<b>${E(s[0])}</b> <span class="small muted">${E(s[1])}</span>`}</p>`).join("")}</div></div>`;
    if (tab === "kosakata") av.innerHTML = `<div class="grid g3">${KJ.vocabDecks.filter(d => d.level === 7).map(d => `<a class="card deck" href="#/vocab/deck/${d.id}" style="text-decoration:none;color:inherit"><div class="d-ico">${d.icon}</div><h3>${E(d.title)}</h3><div class="small muted">${KJ.parseDeck(d).length} kata</div></a>`).join("")}</div>`;
  };

  // ---------- SUMBER ----------
  V.resources = function (root) {
    root.innerHTML = `<div class="topbar"><div><h1>🔗 Sumber Belajar</h1><div class="sub">Pelengkap website ini — terutama untuk audio asli & kosakata tambahan</div></div></div>
      <div class="banner info">Strategi imersi: mulai level 2, ganti subtitle konten Korea ke <b>subtitle Korea</b>. Setiap menemukan kata baru yang menarik, tambahkan ke "Kosakata Saya".</div>
      <div class="grid g2">${KJ.resources.map(c => `<div class="card"><h2>${E(c.cat)}</h2>${c.items.map(it => `<div class="quest"><div class="q-body"><b>${it[1] ? `<a href="${E(it[1])}" target="_blank" rel="noopener">${E(it[0])}</a>` : E(it[0])}</b><div class="small muted">${E(it[2])}</div></div></div>`).join("")}</div>`).join("")}</div>`;
  };

  // ---------- PENGATURAN ----------
  V.settings = function (root) {
    const s = KJ.S.settings, voices = KJ.koVoices();
    root.innerHTML = `<div class="topbar"><div><h1>⚙️ Pengaturan</h1></div></div>
      <div class="grid g2">
        <div class="card"><h2>Profil & target</h2>
          <label class="lbl">Nama panggilan</label><input type="text" id="sName" value="${E(s.name)}">
          <label class="lbl">Mode belajar</label><select id="sMode"><option value="kilat" ${s.mode === "kilat" ? "selected" : ""}>⚡ Kilat — ±15–20 menit/hari</option><option value="serius" ${s.mode === "serius" ? "selected" : ""}>🔥 Serius — 1–2 jam/hari</option></select>
          <label class="lbl">Target level TOPIK</label><select id="sLvl">${[2, 3, 4, 5, 6].map(l => `<option value="${l}" ${+s.targetLevel === l ? "selected" : ""}>TOPIK ${l}${l === 4 ? " (minimum melamar)" : l >= 5 ? " (kompetitif di agensi)" : ""}</option>`).join("")}</select>
          <label class="lbl">Tanggal target ujian</label><input type="date" id="sDate" value="${E(s.targetDate)}">
          <label class="lbl">Tema</label><select id="sTheme">${[["auto", "Ikuti sistem"], ["light", "Terang"], ["dark", "Gelap"]].map(t => `<option value="${t[0]}" ${s.theme === t[0] ? "selected" : ""}>${t[1]}</option>`).join("")}</select>
          <label class="task" style="margin-top:12px"><input type="checkbox" id="sUnlock" ${s.unlockAll ? "checked" : ""}><span>Buka semua level (kalau kamu sudah pernah belajar sebelumnya)</span></label>
          <button class="btn grad" id="sSave" style="margin-top:12px">Simpan</button></div>
        <div class="card"><h2>🔊 Suara</h2>
          ${voices.length ? `<label class="lbl">Suara Korea</label><select id="sVoice">${voices.map(v => `<option ${v.name === s.voice ? "selected" : ""}>${E(v.name)}</option>`).join("")}</select>`
            : `<div class="banner">Suara Korea belum terdeteksi di perangkat ini. <br>• <b>Windows:</b> Settings › Time & Language › Language › Add Korean (centang Speech). <br>• <b>Android:</b> Settings › Text-to-speech › Google › install Korean. <br>• <b>iPhone:</b> Settings › Accessibility › Spoken Content › Voices › Korean. <br>Lalu muat ulang halaman. Chrome & Edge biasanya sudah punya suara Korea online.</div>`}
          <label class="lbl">Kecepatan: <span id="rv">${s.rate}</span>×</label><input type="range" id="sRate" min="0.5" max="1.3" step="0.05" value="${s.rate}" style="width:100%">
          <button class="btn soft" id="sTest" style="margin-top:10px">▶︎ Tes suara</button>
          <h2 style="margin-top:22px">💾 Data & backup</h2>
          <p class="small muted">Progres disimpan di browser ini. Untuk pindah laptop/PC/HP: ekspor di perangkat lama, impor di perangkat baru.</p>
          <div class="row"><button class="btn grad sm" id="sExp">⬇️ Ekspor backup</button><label class="btn soft sm" style="cursor:pointer">⬆️ Impor backup<input type="file" id="sImp" accept=".json,application/json" hidden></label><button class="btn bad sm" id="sReset">Reset semua</button></div>
        </div>
      </div>`;
    const $ = id => root.querySelector("#" + id);
    $("sSave").onclick = () => {
      Object.assign(s, { name: $("sName").value.trim(), mode: $("sMode").value, targetLevel: +$("sLvl").value, targetDate: $("sDate").value, theme: $("sTheme").value, unlockAll: $("sUnlock").checked });
      KJ.save(); KJ.applyTheme(); KJ.refreshChrome(); KJ.toast("Tersimpan ✓");
    };
    if ($("sVoice")) $("sVoice").onchange = e => KJ.setVoice(e.target.value);
    $("sRate").oninput = e => { s.rate = +e.target.value; $("rv").textContent = s.rate; KJ.save(); };
    $("sTest").onclick = () => KJ.speak("안녕하세요! 한국어 공부, 오늘도 화이팅!");
    $("sExp").onclick = () => {
      const blob = new Blob([KJ.exportState()], { type: "application/json" });
      const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "korean-journey-backup-" + KJ.today() + ".json"; a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    };
    $("sImp").onchange = e => {
      const f = e.target.files[0]; if (!f) return;
      const rd = new FileReader();
      rd.onload = () => { try { KJ.importState(rd.result); KJ.applyTheme(); KJ.refreshChrome(); KJ.toast("Backup dipulihkan ✓"); V.settings(root); } catch (err) { KJ.toast("Gagal: " + err.message); } };
      rd.readAsText(f);
    };
    $("sReset").onclick = () => {
      KJ.modal(`<h2>Reset semua progres?</h2><p class="muted">XP, kartu, grammar, badge, dan tulisan akan dihapus permanen dari browser ini. Ekspor backup dulu kalau ragu.</p>
        <div class="row"><button class="btn bad" id="rsYes">Ya, hapus semua</button><button class="btn ghost" onclick="KJ.closeModal()">Batal</button></div>`);
      document.getElementById("rsYes").onclick = () => { KJ.resetAll(); KJ.closeModal(); KJ.applyTheme(); KJ.refreshChrome(); location.hash = "#/home"; KJ.router(); };
    };
  };
})();
