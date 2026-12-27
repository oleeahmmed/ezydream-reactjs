import { MEASURE } from "./content";

type Win = { dataLayer?: unknown[]; gtag?: (...a: unknown[]) => void; fbq?: ((...a: unknown[]) => void) & { queue?: unknown[]; callMethod?: (...a: unknown[]) => void; loaded?: boolean; version?: string; push?: unknown }; _linkedin_data_partner_ids?: string[] };
const load = (src: string) => { const s = document.createElement("script"); s.async = true; s.src = src; document.head.append(s); };
let on = false;
/** Counts one step of a visitor: a press on WhatsApp, a call, a demo. It says that a button was pressed, not that a message was sent. */
export function count(what: "whatsapp" | "phone" | "messenger" | "email" | "demo" | "form") {
  if (!on) return;
  const w = window as unknown as Win, page = location.pathname;
  w.gtag?.("event", `${what}_click`, { page_path: page });
  if (what === "demo") w.fbq?.("trackCustom", "DemoOpen", { page }); else w.fbq?.("track", what === "form" ? "Lead" : "Contact", { content_name: what, page });
}
/** Counts something that was only seen, in Google Analytics alone. */
export const note = (name: string) => { if (on) (window as unknown as Win).gtag?.("event", name, { page_path: location.pathname }); };
const kind = (href: string) => href.startsWith("tel:") ? "phone" : href.startsWith("mailto:") ? "email" : href.startsWith("https://wa.me/") ? "whatsapp" : href.startsWith("https://m.me/") ? "messenger" : href.startsWith("https://erp.ezydream.com") ? "demo" : undefined;

/** Loads only what has a number in MEASURE. Nothing while developing, in Europe (the law there asks first) or for people whose browser says no. */
export function measure() {
  const { google, pixel, linkedin } = MEASURE, w = window as unknown as Win;
  if (import.meta.env.DEV || !(google || pixel || linkedin) || (navigator as { globalPrivacyControl?: boolean }).globalPrivacyControl || Intl.DateTimeFormat().resolvedOptions().timeZone?.startsWith("Europe/")) return;
  on = true;
  if (google) { w.dataLayer = w.dataLayer ?? []; w.gtag = function () { w.dataLayer!.push(arguments); }; w.gtag("js", new Date()); w.gtag("config", google); load(`https://www.googletagmanager.com/gtag/js?id=${google}`); }
  if (pixel) { const f: NonNullable<Win["fbq"]> = (...a) => { if (f.callMethod) f.callMethod(...a); else f.queue!.push(a); }; f.queue = []; f.push = f; f.loaded = true; f.version = "2.0"; w.fbq = f; (w as { _fbq?: unknown })._fbq = f; f("init", pixel); f("track", "PageView"); load("https://connect.facebook.net/en_US/fbevents.js"); }
  if (linkedin) { w._linkedin_data_partner_ids = [linkedin]; load("https://snap.licdn.com/li.lms-analytics/insight.min.js"); }
  addEventListener("click", (e) => { const a = (e.target as Element).closest?.<HTMLAnchorElement>("a[href]"), k = a && kind(a.href); if (k) count(k); }, true);
}
