import type { RankRow } from "../data/types";
import { closeModal } from "../ui/overlay";

export function RankUp({ rank }: { rank: RankRow }) {
  return (
    <div style="text-align:center">
      <div style="font-size:64px" aria-hidden="true">🏆</div>
      <h2>Naik rank!</h2>
      <p class="ko" style="font-size:28px;font-weight:900;margin:6px 0">{rank[1]}</p>
      <p class="muted">{rank[2]} — terus semangat!</p>
      <button class="btn grad" onClick={closeModal}>Gas lanjut!</button>
    </div>
  );
}
