import { renderToString } from "react-dom/server";
import { speak, t, to } from "./lang";
import { Layout } from "./layout";
import { MEASURE } from "./content";
import { buyerOf } from "./buyers";
import { guideOf } from "./guides";
import { nameOf } from "./names";
import { startOf } from "./price";
import { codeOf, ROUTES } from "./routes";

export const proof = MEASURE.proof;
/** Used by pages.mjs: every page in both languages as a file of its own, so that Google and slow phones get the words at once. */
export const pages: { key: string; lang: string; path: string; title: string; text: string; picture: string; code: string; html: string; data: object[] }[] = [];
const SITE = "https://ezydream.com", full = (key: string) => SITE + (to(key) === "/" ? "/" : to(key)), company = { "@id": `${SITE}/#company` };
/** What a page is, for search engines. Only things that the page also says. The company itself is in index.html, a guide says it in article.tsx. */
function dataOf(key: string): object[] {
  if (!key) return [{ "@type": "WebSite", "@id": `${SITE}/#website`, name: "EzyDream", url: `${SITE}/`, inLanguage: ["bn", "en"], publisher: company }];
  const s = nameOf(key), short = (x: string) => x.split(" | ")[0]!, title = short(t(ROUTES[key]!.title)), list: object[] = [], up = s || buyerOf(key) ? "software" : guideOf(key) ? "guides" : "";
  const steps = [["", "EzyDream"], ...(up ? [[up, up === "guides" ? t("Guides", "গাইড") : t("Software", "সফটওয়্যার")]] : []), [key, s ? t(s.name) : title]];
  list.push({ "@type": "BreadcrumbList", itemListElement: steps.map(([k, name], i) => ({ "@type": "ListItem", position: i + 1, name, item: full(k!) })) });
  if (s) list.push({ "@type": "SoftwareApplication", name: `EzyDream ${s.name[0]}`, applicationCategory: "BusinessApplication", operatingSystem: "Web, Android, iOS", url: full(key), description: t(ROUTES[key]!.text), inLanguage: lang(), provider: company, offers: { "@type": "Offer", price: startOf(key), priceCurrency: "BDT", url: full("pricing") } });
  if (key === "erp-implementation") list.push({ "@type": "Service", name: title, serviceType: ["ERP implementation", "Odoo implementation", "SAP Business One", "ERPNext", "QuickBooks"], description: t(ROUTES[key]!.text), areaServed: { "@type": "Country", name: "Bangladesh" }, provider: company, url: full(key) });
  if (key === "garments-erp") list.push({ "@type": "SoftwareApplication", name: "EzyDream Garments ERP", applicationCategory: "BusinessApplication", operatingSystem: "Web, Android, iOS", url: full(key), description: t(ROUTES[key]!.text), inLanguage: "en", provider: company });
  return list;
}
const lang = () => t("en", "bn");
for (const [key, r] of Object.entries(ROUTES)) {
  const { default: Page } = await r.load();
  for (const lang of ["bn", "en"] as const) {
    speak(lang);
    pages.push({ key, lang, path: to(key), title: t(r.title), text: t(r.text), picture: `share/${r.art ?? "erp"}-${lang}.jpg`, code: codeOf(key), html: renderToString(<Layout at={key}><Page at={key} /></Layout>), data: dataOf(key) });
  }
}
