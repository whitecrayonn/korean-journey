import { useState } from "preact/hooks";
import { levelInfo } from "../data/grammar";
import { allGrammar, grammarList } from "../core/content";
import { addXP, bump } from "../core/gamify";
import { studyLevel } from "../core/progress";
import { genGrammarQuiz } from "../core/quizgen";
import { S, commit, useRev } from "../core/state";
import { Quiz } from "../components/Quiz";
import { Bar, Ex, SpeakBtn, TopBar, go } from "../ui/bits";
import type { ViewProps } from "../app";

function toggle(id: string) {
  const s = S();
  if (s.grammar[id]) delete s.grammar[id];
  else { s.grammar[id] = Date.now(); bump("grammar"); addXP(10, "Grammar dikuasai"); }
  commit();
}

export function GrammarView({ params }: ViewProps) {
  useRev();
  const p = Number(params[0]);
  const level = p >= 1 && p <= 6 ? p : studyLevel();
  const [filter, setFilter] = useState("");
  const [quiz, setQuiz] = useState(false);
  const s = S(), list = grammarList(level), done = list.filter(g => s.grammar[g.id]).length;

  if (quiz) return <Quiz make={() => genGrammarQuiz(level, 12)} title={`Kuis grammar TOPIK ${level}`} backHash={`#/grammar/${level}`} />;

  const f = filter.toLowerCase();
  const shown = list.filter(g => !f || (g.pat + g.mean + g.ex + g.tr + g.note).toLowerCase().includes(f));
  return (
    <>
      <TopBar title="🧩 Grammar" sub={`${allGrammar().length} pola · level 1–6`}>
        <button class="btn grad" onClick={() => setQuiz(true)}>🎯 Kuis level {level}</button>
        <button class="btn soft" onClick={() => go(`#/games/susun/${level}`)}>🧱 Susun kalimat</button>
      </TopBar>
      <div class="tabs" role="tablist">
        {[1, 2, 3, 4, 5, 6].map(l => {
          const gl = grammarList(l);
          return <a key={l} role="tab" aria-selected={l === level} class={`tab ${l === level ? "active" : ""}`} href={`#/grammar/${l}`}>TOPIK {l} <span class="chip">{gl.filter(g => s.grammar[g.id]).length}/{gl.length}</span></a>;
        })}
      </div>
      <div class="card" style="margin-bottom:14px">
        <div class="row between"><b>{levelInfo[level].desc}</b><span class="chip ok">{done}/{list.length} dikuasai</span></div>
        <Bar pct={(done / list.length) * 100} style="margin-top:10px" />
        <input type="search" aria-label="Cari grammar" placeholder="Cari pola atau arti… (mis. 'karena', '-는데')" style="margin-top:12px" value={filter} onInput={e => setFilter(e.currentTarget.value)} />
      </div>
      <div class="stack">
        {shown.length ? shown.map(g => {
          const on = !!s.grammar[g.id];
          return (
            <div key={g.id} class={`card gcard ${on ? "learned" : ""}`}>
              <div class="row between">
                <div><span class="pat ko">{g.pat}</span> <span class="muted">— {g.mean}</span></div>
                <button class={`btn sm ${on ? "good" : "soft"}`} aria-pressed={on} onClick={() => toggle(g.id)}>{on ? "✓ Dikuasai" : "Tandai dikuasai"}</button>
              </div>
              <div class="ex ko"><Ex ex={g.ex} /> <SpeakBtn text={g.ex} /></div>
              <div class="muted">{g.tr}</div>
              {g.note && <div class="small" style="margin-top:6px">💡 {g.note}</div>}
            </div>
          );
        }) : <p class="muted">Tidak ditemukan.</p>}
      </div>
    </>
  );
}
