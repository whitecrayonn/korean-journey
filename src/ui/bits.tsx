// Small shared building blocks.
import type { ComponentChildren } from "preact";
import { speak } from "../core/tts";
import { exParts } from "../core/util";

export function SpeakBtn({ text, label }: { text: string; label?: string }) {
  return label
    ? <button type="button" class="btn soft sm" onClick={e => { e.stopPropagation(); speak(text); }}>🔊 {label}</button>
    : <button type="button" class="icon-btn" title="Dengarkan" aria-label={`Dengarkan: ${text}`} onClick={e => { e.stopPropagation(); speak(text); }}>🔊</button>;
}

/** Grammar example with the {grammar part} highlighted. */
export function Ex({ ex }: { ex: string }) {
  return <>{exParts(ex).map((p, i) => p.hl ? <mark key={i} class="hl">{p.t}</mark> : p.t)}</>;
}

export function Bar({ pct, style }: { pct: number; style?: string }) {
  return <div class="bar" style={style}><i style={{ width: `${Math.max(0, Math.min(100, pct))}%` }} /></div>;
}

export function Tabs({ items, active, base }: { items: [string, string][]; active: string; base: string }) {
  return (
    <div class="tabs" role="tablist">
      {items.map(([id, label]) => (
        <a key={id} role="tab" aria-selected={id === active} class={`tab ${id === active ? "active" : ""}`} href={`${base}/${id}`}>{label}</a>
      ))}
    </div>
  );
}

export function TopBar({ title, sub, children }: { title: ComponentChildren; sub?: ComponentChildren; children?: ComponentChildren }) {
  return (
    <div class="topbar">
      <div><h1>{title}</h1>{sub && <div class="sub">{sub}</div>}</div>
      {children && <div class="row">{children}</div>}
    </div>
  );
}

export function ResultCard({ icon, title, children }: { icon: string; title: ComponentChildren; children?: ComponentChildren }) {
  return (
    <div class="card flash-wrap" style="text-align:center">
      <div style="font-size:56px" aria-hidden="true">{icon}</div>
      <h2>{title}</h2>
      {children}
    </div>
  );
}

export const go = (hash: string) => { location.hash = hash; };
