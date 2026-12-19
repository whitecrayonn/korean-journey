import { levelInfo } from "../data/grammar";
import { badges, quotes } from "../data/roadmap";
import { DAY, dkey, today } from "../core/date";
import { dayStat, learnedCount, questBonusXP, questList, rank, streakAlive } from "../core/gamify";
import { currentLevel, eta, minutesOn, totalHours } from "../core/progress";
import { planSummary, todayPlan } from "../core/guide";
import { openStep } from "./Today";
import { S, useRev } from "../core/state";
import { Bar } from "../ui/bits";

const fmt = (d: Date) => d.toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });

function Heatmap() {
  const s = S(), now = new Date();
  const start = new Date(); start.setDate(start.getDate() - 83 - start.getDay());
  const cells = [];
  for (let i = 0; i < 84 + now.getDay() + 1; i++) {
    const d = new Date(start.getTime() + i * DAY), k = dkey(d), x = s.xpLog[k] ?? 0;
    const l = x === 0 ? 0 : x < 30 ? 1 : x < 80 ? 2 : x < 160 ? 3 : 4;
    cells.push(<i key={k} data-l={l} title={`${k}: ${x} XP · ${minutesOn(k)} mnt`} />);
  }
  return <div class="heat" role="img" aria-label="Aktivitas XP 12 minggu terakhir">{cells}</div>;
}

function GuideCard() {
  const plan = todayPlan(), sum = planSummary(plan);
  return (
    <div class="card guide-card">
      <div class="row between"><h2>📍 Panduan hari ini</h2><a class="small" href="#/today">Lihat lengkap</a></div>
      <div class="small muted">{sum.allDone ? `Semua ${sum.total} langkah selesai 🎉` : `Langkah ${sum.idx} dari ${sum.total} · sisa ±${sum.minsLeft} menit`}</div>
      <Bar pct={(sum.doneN / Math.max(1, sum.total)) * 100} style="margin:8px 0 4px" />
      {sum.req.map((st, i) => (
        <a key={st.id} class={`quest ${st.done ? "done" : ""}`} href="#/today" onClick={e => { if (!st.done) { e.preventDefault(); openStep(st); } }} style="text-decoration:none;color:inherit">
          <div class="q-ico" aria-hidden="true">{st.done ? "✅" : i + 1}</div>
          <div class="q-body"><b>{st.ico} {st.title}</b><div class="small muted">{st.done ? "Selesai" : st === sum.cur ? "Langkah sekarang" : `${st.have}/${st.need}`}</div></div>
          <span aria-hidden="true">›</span>
        </a>
      ))}
      {sum.cur
        ? <button class="btn grad block" style="margin-top:10px" onClick={() => openStep(sum.cur!)}>▶ {sum.doneN || sum.cur.have ? "Lanjutkan" : "Mulai"}: {sum.cur.title}</button>
        : <a class="btn soft block" style="margin-top:10px" href="#/today">Lihat langkah tambahan</a>}
    </div>
  );
}

export function Home() {
  useRev();
  const s = S(), r = rank(), streak = streakAlive(), lvl = currentLevel();
  const q = quotes[new Date().getDate() % quotes.length];
  const e = eta(), quests = questList();
  return (
    <>
      <div class="hero">
        <div class="row between">
          <div>
            <div class="muted small">{s.settings.name ? `안녕하세요, ${s.settings.name}!` : "안녕하세요!"} · Mode {s.settings.mode === "serius" ? "Serius 🔥" : "Kilat ⚡"}</div>
            <h2 class="ko">{r.cur[1]} <span style="font-weight:600;font-size:16px">· {r.cur[2]}</span></h2>
            <div class="muted small">{r.next ? <>{s.xp} / {r.next[0]} XP menuju <span class="ko">{r.next[1]}</span></> : `${s.xp} XP — rank tertinggi!`}</div>
          </div>
          <div style="text-align:right"><div style="font-size:34px;font-weight:900">🔥 {streak}</div><div class="muted small">hari streak</div></div>
        </div>
        <Bar pct={r.pct} style="margin:12px 0 10px" />
        <div class="ko" style="font-weight:700">"{q[0]}"</div><div class="muted small">{q[1]}</div>
      </div>

      <div class="grid g4" style="margin-top:16px">
        <div class="card stat"><b>{levelInfo[lvl].name}</b><span>Tahap sekarang</span></div>
        <div class="card stat"><b>{learnedCount()}</b><span>Kata dipelajari</span></div>
        <div class="card stat"><b>{Object.keys(s.grammar).length}</b><span>Grammar dikuasai</span></div>
        <div class="card stat"><b>{totalHours().toFixed(1)}</b><span>Jam belajar · hari ini {minutesOn(today())} mnt</span></div>
      </div>

      <div class="grid g2" style="margin-top:16px">
        <GuideCard />
        <div class="card"><div class="row between"><h2>🎯 Misi harian</h2><a class="small" href="#/settings">Ganti mode</a></div>
          {quests.map(x => (
            <div key={x.label} class={`quest ${x.done ? "done" : ""}`}>
              <div class="q-ico" aria-hidden="true">{x.done ? "✅" : x.ico}</div>
              <div class="q-body"><b>{x.label}</b><Bar pct={(x.have / x.need) * 100} style="margin-top:6px" /></div>
              <span class="small muted">{x.have}/{x.need}</span>
            </div>
          ))}
          <p class="small muted" style="margin:8px 0 0">Selesaikan semua → bonus {questBonusXP()} XP {dayStat().questBonus ? "✅ sudah didapat" : ""}</p>
        </div>
      </div>

      <div class="grid g2" style="margin-top:16px">
        <div class="card"><h2>📅 Estimasi siap TOPIK {e.target}</h2>
          <p style="margin:4px 0">Sisa ±<b>{e.hours} jam</b> belajar. Dengan rata-rata <b>{e.avg} menit/hari</b> (14 hari terakhir, minimal dihitung 15), kamu diperkirakan siap sekitar <b>{fmt(e.date)}</b>.</p>
          {e.need
            ? <div class={`banner ${e.need <= e.avg ? "info" : ""}`} style="margin:10px 0 0">{e.need <= e.avg ? "✅ On track untuk target " : "⚠️ Untuk mengejar target "}{fmt(new Date(s.settings.targetDate))} kamu perlu ±<b>{e.need} menit/hari</b>.</div>
            : <p class="small muted">Atur tanggal target ujian di <a href="#/settings">Pengaturan</a> untuk melihat kebutuhan menit per hari.</p>}
          <p class="small muted" style="margin-bottom:0">Patokan: ±200 jam per level (standar lembaga bahasa kampus Korea).</p>
        </div>
        <div class="card"><h2>🗓️ Aktivitas 12 minggu</h2><Heatmap />
          <p class="small muted" style="margin-bottom:0">Streak terbaik: {s.streak.best} hari · Total {s.xp} XP</p></div>
      </div>

      <h3 class="section-title">🏅 Badge ({Object.keys(s.badges).length}/{badges.length})</h3>
      <div class="badge-grid">
        {badges.map(b => (
          <div key={b[0]} class={`badge ${s.badges[b[0]] ? "got" : ""}`} title={b[3]}>
            <div class="b-ico" aria-hidden="true">{b[1]}</div><b>{b[2]}</b><span>{b[3]}</span>
          </div>
        ))}
      </div>
    </>
  );
}
