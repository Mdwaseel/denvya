/**
 * Meta Pixel. Loads only when VITE_META_PIXEL_ID is set at build time, so development and previews stay untracked.
 * Set it in Vercel's environment variables (or a local .env) and redeploy.
 */
type Fbq = ((...args: unknown[]) => void) & { queue?: unknown[]; loaded?: boolean; version?: string; push?: unknown; callMethod?: unknown };
declare global {
  interface Window {
    fbq?: Fbq;
    _fbq?: Fbq;
  }
}

const ID = import.meta.env.VITE_META_PIXEL_ID as string | undefined;

export function initPixel() {
  if (!ID || typeof window === "undefined" || window.fbq) return;
  const fbq: Fbq = (...args: unknown[]) => {
    if (fbq.callMethod) (fbq.callMethod as (...a: unknown[]) => void)(...args);
    else fbq.queue!.push(args);
  };
  fbq.queue = [];
  fbq.loaded = true;
  fbq.version = "2.0";
  fbq.push = fbq;
  window.fbq = fbq;
  window._fbq = fbq;
  const s = document.createElement("script");
  s.async = true;
  s.src = "https://connect.facebook.net/en_US/fbevents.js";
  document.head.appendChild(s);
  fbq("init", ID);
  fbq("track", "PageView");
}

/** Call after a successful waitlist submission. */
export function trackLead() {
  window.fbq?.("track", "Lead");
}
