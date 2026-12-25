import { renderToString } from "react-dom/server";
import { speak, t, to } from "./lang";
import { Layout } from "./layout";
import { codeOf, ROUTES } from "./routes";

/** Used by pages.mjs: every page in both languages as a file of its own, so that Google and slow phones get the words at once. */
export const pages: { key: string; lang: string; path: string; title: string; text: string; picture: string; code: string; html: string }[] = [];
for (const [key, r] of Object.entries(ROUTES)) {
  const { default: Page } = await r.load();
  for (const lang of ["bn", "en"] as const) {
    speak(lang);
    pages.push({ key, lang, path: to(key), title: t(r.title), text: t(r.text), picture: `share/${r.art ?? "erp"}-${lang}.jpg`, code: codeOf(key), html: renderToString(<Layout at={key}><Page at={key} /></Layout>) });
  }
}
