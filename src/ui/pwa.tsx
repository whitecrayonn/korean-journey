// PWA service-worker registration (Fase E). A new version waits until the
// learner taps "Muat ulang", so an exam or recording is never interrupted.
import { signal } from "@preact/signals";
import { registerSW } from "virtual:pwa-register";
import { toast } from "../core/events";

const needRefresh = signal(false);
let update: ((reload?: boolean) => Promise<void>) | null = null;

export function initPWA(): void {
  if (!("serviceWorker" in navigator)) return;
  update = registerSW({
    onNeedRefresh() { needRefresh.value = true; },
    onOfflineReady() { toast("Siap dipakai offline 📴"); },
  });
}

export function UpdateBanner() {
  if (!needRefresh.value) return null;
  return (
    <div class="update-bar" role="status">
      <span>Versi baru tersedia.</span>
      <button class="btn grad sm" onClick={() => update?.(true)}>Muat ulang</button>
      <button class="btn ghost sm" onClick={() => { needRefresh.value = false; }}>Nanti</button>
    </div>
  );
}
