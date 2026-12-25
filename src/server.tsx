import { renderToString } from "react-dom/server";
import { Layout } from "./layout";
import { isSystem, ROUTES } from "./routes";

/** Used by pages.mjs: every page as a file of its own, so that Google and slow phones get the words at once. */
export const pages = await Promise.all(Object.entries(ROUTES).map(async ([at, r]) => {
  const { default: Page } = await r.load();
  return { key: at, title: r.title, text: r.text, picture: isSystem(at) ? `sys/${at}-1-1440.webp` : "share.webp", code: isSystem(at) ? "system" : { "": "home", "ai-agents": "agents" }[at] ?? at, html: renderToString(<Layout at={at}><Page at={at} /></Layout>) };
}));
