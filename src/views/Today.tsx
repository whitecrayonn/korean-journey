// "Panduan hari ini": the guided, step-by-step daily path (see core/guide.ts).
import { stages } from "../data/roadmap";
import { levelInfo } from "../data/grammar";
import { WEEKDAYS, planSummary, setActiveStep, todayPlan, type GuideStep } from "../core/guide";
import { currentLevel, levelProgress } from "../core/progress";
import { S, useRev } from "../core/state";
import { Bar, TopBar, go } from "../ui/bits";

export const openStep = (st: GuideStep) => { setActiveStep(st.id); go(st.href); };

function StepRow({ st, n, current }: { st: GuideStep; n: number | null; current: boolean }) {
  return (
    <li class={`gstep ${st.done ? "done" : ""} ${current ? "cur" : ""}`}>
      <div class="gnum" aria-hidden="true">{st.done ? "✓" : n ?? "+"}</div>
      <div class="gbody">
        <div class="row between" style="gap:6px">
          <b>{st.ico} {st.title}</b>
          <span class="row" style="gap:6px">
            {st.optional && <span class="chip">opsional</span>}
            <span class={`chip ${st.done ? "ok" : ""}`}>{st.done ? "selesai" : `${st.have}/${st.need}`}</span>
          </span>
        </div>
        {!st.done && <Bar pct={(st.have / st.need) * 100} style="margin:8px 0 6px" />}
        <div class="small muted"><b>Kenapa:</b> {st.why}</div>
        {(current || (!st.done && st.optional)) && <div class="small" style="margin-top:4px"><b>Caranya:</b> {st.how}</div>}
        {!st.done && (
          <div class="row" style="margin-top:10px">
            <button class={`btn ${current ? "grad" : "soft"} sm`} onClick={() => openStep(st)}>{current ? (st.have ? "▶ Lanjutkan" : "▶ Mulai") : "Buka"} · ±{st.mins} mnt</button>
          </div>
        )}
      </div>
    </li>
  );
}

function Journey() {
  const lvl = currentLevel(), st = stages.find(x => x.level === Math.min(lvl, 7));
  const p = lvl >= 1 && lvl <= 6 ? levelProgress(lvl) : null;
  const rule = lvl === 0
    ? `Lulus kuis Hangul dengan skor minimal 80% (skor terbaikmu ${S().stats.hangulBest || 0}%).`
    : lvl <= 6
      ? `Lulus Boss TOPIK ${lvl}. Paling enak dicoba saat progres level sudah 60% atau lebih (sekarang ${p?.pct ?? 0}%).`
      : "Selesaikan semua misi Agency Track.";
  return (
    <div class="card">
      <h2>🧭 Posisi kamu di perjalanan</h2>
      <p style="margin:4px 0 8px"><b>{st?.emoji} {st?.title ?? levelInfo[lvl]?.name}</b></p>
      {p && <>
        <Bar pct={p.pct} style="margin-bottom:6px" />
        <div class="small muted">Progres level {p.pct}% · grammar {p.gDone}/{p.gTotal} · kata {p.wDone}/{p.wTotal} · misi {p.tDone}/{p.tTotal}</div>
      </>}
      {st && <>
        <h3 style="margin-top:12px">Target tahap ini</h3>
        <ul class="small" style="margin:0;padding-left:18px">{st.goals.map(g => <li key={g}>{g}</li>)}</ul>
      </>}
      <div class="banner info" style="margin:12px 0 0"><b>Cara naik ke tahap berikutnya:</b> {rule}</div>
    </div>
  );
}

function Week() {
  const wd = new Date().getDay(), serius = S().settings.mode === "serius", lvl = currentLevel();
  const daily = lvl === 0 ? "Pelajari Hangul + kuis" : serius ? "Review, kata baru, 2 grammar, kuis, listening, shadowing" : "Review, kata baru, 1 grammar, kuis";
  const rows: [number, string][] = [1, 2, 3, 4, 5, 6, 0].map(d => {
    let t = daily;
    if (lvl >= 1 && lvl <= 6) {
      if (d === 6 || (serius && d === 3)) t += " + misi skill (opsional)";
      if (d === 0) t += lvl >= 3 ? " + latihan menulis TOPIK" : serius ? "" : " + listening";
    }
    return [d, t];
  });
  return (
    <div class="card">
      <h2>📅 Ritme mingguan</h2>
      <div class="week">
        {rows.map(([d, t]) => <div key={d} class={`wk ${d === wd ? "today" : ""}`}><b>{WEEKDAYS[d]}</b><span class="small">{t}</span></div>)}
      </div>
      <p class="small muted" style="margin-bottom:0">Kalau satu hari terlewat, tidak apa-apa. Besok panduannya menyesuaikan sendiri: kartu yang tertunda masuk ke review.</p>
    </div>
  );
}

export function Today() {
  useRev();
  const s = S(), plan = todayPlan(), sum = planSummary(plan);
  const req = plan.filter(x => !x.optional), extra = plan.filter(x => x.optional);
  const date = new Date().toLocaleDateString("id-ID", { weekday: "long", day: "numeric", month: "long" });
  return (
    <>
      <TopBar title="📍 Panduan hari ini" sub={<>{date} · Mode {s.settings.mode === "serius" ? "Serius 🔥 (±1 jam)" : "Kilat ⚡ (±20 menit)"} · <a href="#/settings">ganti</a></>} />

      <div class="hero">
        {sum.allDone ? <>
          <h2>🎉 Selesai untuk hari ini!</h2>
          <div class="muted">Semua {sum.total} langkah beres. Panduan besok sudah menyesuaikan dengan progresmu.</div>
        </> : <>
          <div class="muted small">Langkah {sum.idx} dari {sum.total} · sisa ±{sum.minsLeft} menit</div>
          <h2>{sum.cur!.ico} {sum.cur!.title}</h2>
          <Bar pct={(sum.doneN / Math.max(1, sum.total)) * 100} style="margin:10px 0 12px" />
          <button class="btn lg" style="background:#fff;color:var(--primary)" onClick={() => openStep(sum.cur!)}>{sum.doneN || sum.cur!.have ? "▶ Lanjutkan" : "▶ Mulai sesi"}</button>
        </>}
      </div>

      <div class="banner info" style="margin-top:14px">Ikuti langkahnya dari atas ke bawah. Tiap langkah tercentang sendiri saat kamu mengerjakannya, lalu bar di atas halaman menunjukkan langkah berikutnya.</div>

      <ol class="gsteps">
        {req.map((st, i) => <StepRow key={st.id} st={st} n={i + 1} current={st === sum.cur} />)}
      </ol>

      {extra.length > 0 && <>
        <h3 class="section-title">➕ Kalau masih ada waktu</h3>
        <ol class="gsteps">{extra.map(st => <StepRow key={st.id} st={st} n={null} current={false} />)}</ol>
      </>}

      {sum.allDone && (
        <div class="card" style="margin-top:14px">
          <h2>Mau lanjut sedikit lagi?</h2>
          <div class="row">
            <a class="btn soft" href="#/games">🎮 Arcade</a>
            <a class="btn soft" href="#/speak">🎙️ Bicara</a>
            <a class="btn soft" href="#/topik/latihan">📝 Bank soal TOPIK</a>
          </div>
        </div>
      )}

      <div class="grid g2" style="margin-top:16px">
        <Journey />
        <Week />
      </div>
    </>
  );
}
