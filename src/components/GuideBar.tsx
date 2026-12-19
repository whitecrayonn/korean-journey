// Slim bar on top of other pages while a guide step is open: shows progress on
// that step, and once it is done, the next step with one tap.
import { activeStep, clearActiveStep, planSummary, setActiveStep, todayPlan } from "../core/guide";
import { rev, useRev } from "../core/state";
import { go } from "../ui/bits";

export function GuideBar({ view }: { view: string }) {
  useRev();
  if (view === "home" || view === "today" || view === "settings") return null;
  const id = activeStep();
  if (!id) return null;
  const plan = todayPlan(), sum = planSummary(plan), st = plan.find(x => x.id === id);
  const n = st ? sum.req.indexOf(st) + 1 : 0;
  const close = <button class="icon-btn" aria-label="Tutup panduan" title="Tutup" onClick={() => { clearActiveStep(); rev.value++; }}>✕</button>;

  if (st && !st.done) {
    return (
      <div class="guidebar" role="status">
        <span class="gb-text">📍 {n > 0 ? `Langkah ${n}/${sum.total}: ` : ""}<b>{st.title}</b> · {st.have}/{st.need}</span>
        <a class="btn soft sm" href="#/today">Panduan</a>{close}
      </div>
    );
  }
  const next = sum.cur;
  return (
    <div class="guidebar ok" role="status">
      {next ? <>
        <span class="gb-text">✅ {st ? `${st.title} selesai!` : "Langkah selesai!"} Berikutnya: <b>{next.title}</b></span>
        <button class="btn grad sm" onClick={() => { setActiveStep(next.id); go(next.href); }}>Lanjut ›</button>
      </> : <>
        <span class="gb-text">🎉 Semua langkah hari ini selesai!</span>
        <a class="btn grad sm" href="#/today" onClick={clearActiveStep}>Lihat</a>
      </>}
      {close}
    </div>
  );
}
