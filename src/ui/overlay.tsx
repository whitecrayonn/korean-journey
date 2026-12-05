// Toasts, modal dialog and confetti, driven by signals so any module can open them.
import { signal } from "@preact/signals";
import type { ComponentChildren } from "preact";
import { useEffect, useRef } from "preact/hooks";

interface ToastItem { id: number; msg: string }
const toasts = signal<ToastItem[]>([]);
let toastId = 0;

export function showToast(msg: string): void {
  const id = ++toastId;
  toasts.value = [...toasts.value, { id, msg }];
  setTimeout(() => { toasts.value = toasts.value.filter(t => t.id !== id); }, 2600);
}

const modalContent = signal<ComponentChildren | null>(null);
export const openModal = (content: ComponentChildren) => { modalContent.value = content; };
export const closeModal = () => { modalContent.value = null; };
export const isModalOpen = () => modalContent.value !== null;

export function Overlays() {
  const boxRef = useRef<HTMLDivElement>(null);
  const content = modalContent.value;
  useEffect(() => {
    if (!content) return;
    const prev = document.activeElement as HTMLElement | null;
    const first = boxRef.current?.querySelector<HTMLElement>("input,select,textarea,button,a[href]");
    first?.focus();
    return () => prev?.focus?.();
  }, [content !== null]);
  return (
    <>
      <div class="toast-box" role="status" aria-live="polite">
        {toasts.value.map(t => <div key={t.id} class="toast">{t.msg}</div>)}
      </div>
      {content && (
        <div class="modal-bg" onClick={e => { if (e.target === e.currentTarget) closeModal(); }}>
          <div class="modal" role="dialog" aria-modal="true" ref={boxRef}>{content}</div>
        </div>
      )}
    </>
  );
}

export function fireConfetti(): void {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  let cv = document.getElementById("confetti") as HTMLCanvasElement | null;
  if (!cv) { cv = document.createElement("canvas"); cv.id = "confetti"; cv.setAttribute("aria-hidden", "true"); document.body.appendChild(cv); }
  const ctx = cv.getContext("2d");
  if (!ctx) return;
  const canvas = cv;
  canvas.width = innerWidth; canvas.height = innerHeight;
  const colors = ["#7c5cff", "#ff5fa2", "#19b8a6", "#f5a524", "#4f8cff"];
  const ps = Array.from({ length: 140 }, () => ({
    x: Math.random() * canvas.width, y: -20 - Math.random() * canvas.height * 0.4,
    vx: (Math.random() - 0.5) * 4, vy: 2 + Math.random() * 4, r: 4 + Math.random() * 5,
    c: colors[Math.floor(Math.random() * 5)], a: Math.random() * 6,
  }));
  let f = 0;
  const tick = () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (const p of ps) {
      p.x += p.vx; p.y += p.vy; p.vy += 0.05; p.a += 0.1;
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.a); ctx.fillStyle = p.c;
      ctx.fillRect(-p.r / 2, -p.r / 2, p.r, p.r * 0.6); ctx.restore();
    }
    if (++f < 150) requestAnimationFrame(tick); else ctx.clearRect(0, 0, canvas.width, canvas.height);
  };
  tick();
}
