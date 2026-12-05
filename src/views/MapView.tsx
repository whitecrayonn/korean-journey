import { levelInfo } from "../data/grammar";
import { stages } from "../data/roadmap";
import { addXP, bump, checkBadges } from "../core/gamify";
import { currentLevel, isUnlocked, levelProgress, stageDone } from "../core/progress";
import { S, commit, useRev } from "../core/state";

function toggleTask(id: string, checked: boolean) {
  const s = S();
  if (checked) { s.tasks[id] = Date.now(); bump("task"); addXP(15, "Misi selesai"); }
  else delete s.tasks[id];
  commit(); checkBadges();
}

export function MapView() {
  useRev();
  const cur = currentLevel(), s = S();
  return (
    <>
      <div class="topbar"><div><h1>🗺️ Peta Perjalanan</h1><div class="sub">Dari nol sampai TOPIK 6 + persiapan kerja di agensi</div></div></div>
      <div class="banner info">Setiap level: kuasai grammar ➜ pelajari dek kosakata ➜ selesaikan misi skill ➜ kalahkan <b>Boss</b> (12/15 benar) untuk membuka level berikutnya.</div>
      <div id="stages">
        {stages.map((st, i) => {
          const p = levelProgress(st.level), done = stageDone(st.level), unlocked = isUnlocked(st.level);
          const cls = done ? "done" : st.level === cur ? "current" : !unlocked ? "locked" : "";
          const info = levelInfo[st.level];
          return (
            <div key={st.level} class={`stage ${cls}`}>
              {i < stages.length - 1 && <div class="stage-line" />}
              <div class="stage-dot" aria-hidden="true">{unlocked ? st.emoji : "🔒"}</div>
              <div class="stage-body"><div class="card">
                <div class="row between">
                  <div><h2>{st.title}{!unlocked && <span class="sr-only"> (terkunci)</span>}</h2><div class="small muted">{info.desc}</div></div>
                  <div class="ring" style={`--p:${p.pct};--c:${info.color}`} role="img" aria-label={`Progres ${p.pct}%`}><span>{p.pct}%</span></div>
                </div>
                <details open={st.level === cur} style="margin-top:10px">
                  <summary class="small" style="cursor:pointer;font-weight:700">Detail tahap</summary>
                  <div class="grid g2" style="margin-top:10px">
                    <div><b class="small">Target kemampuan</b>
                      <ul class="small" style="margin:6px 0;padding-left:18px">{st.goals.map(g => <li key={g}>{g}</li>)}</ul>
                      <div class="small muted">{p.gTotal ? `Grammar ${p.gDone}/${p.gTotal} · ` : ""}{p.wTotal ? `Kata ${p.wDone}/${p.wTotal} · ` : ""}Misi {p.tDone}/{p.tTotal}</div>
                    </div>
                    <div><b class="small">Misi skill</b>
                      {st.tasks.map(t => (
                        <label key={t[0]} class={`task ${s.tasks[t[0]] ? "done" : ""}`}>
                          <input type="checkbox" checked={!!s.tasks[t[0]]} onChange={e => toggleTask(t[0], e.currentTarget.checked)} /><span>{t[1]}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                  <div class="row" style="margin-top:10px">
                    {st.level === 0 && <><a class="btn grad sm" href="#/hangul">Belajar Hangul</a><a class="btn soft sm" href="#/hangul/kuis">Kuis Hangul</a></>}
                    {st.level >= 1 && st.level <= 6 && <>
                      <a class="btn grad sm" href={`#/grammar/${st.level}`}>Grammar</a>
                      <a class="btn soft sm" href="#/vocab">Kosakata</a>
                      <a class={`btn ${p.pct >= 60 ? "warn" : "ghost"} sm`} href={`#/boss/${st.level}`}>⚔️ Boss {s.boss[st.level]?.passed ? "✓" : ""}</a>
                    </>}
                    {st.level === 7 && <a class="btn grad sm" href="#/agency">Buka Agency Track</a>}
                  </div>
                </details>
              </div></div>
            </div>
          );
        })}
      </div>
    </>
  );
}
