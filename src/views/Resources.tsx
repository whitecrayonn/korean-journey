import { resources } from "../data/roadmap";
import { TopBar } from "../ui/bits";

export function Resources() {
  return (
    <>
      <TopBar title="🔗 Sumber Belajar" sub="Pelengkap website ini — terutama untuk audio asli & kosakata tambahan" />
      <div class="banner info">Strategi imersi: mulai level 2, ganti subtitle konten Korea ke <b>subtitle Korea</b>. Setiap menemukan kata baru yang menarik, tambahkan ke "Kosakata Saya".</div>
      <div class="grid g2">
        {resources.map(c => (
          <div key={c.cat} class="card"><h2>{c.cat}</h2>
            {c.items.map(it => (
              <div key={it[0]} class="quest"><div class="q-body">
                <b>{it[1] ? <a href={it[1]} target="_blank" rel="noopener noreferrer">{it[0]}</a> : it[0]}</b>
                <div class="small muted">{it[2]}</div>
              </div></div>
            ))}
          </div>
        ))}
      </div>
    </>
  );
}
