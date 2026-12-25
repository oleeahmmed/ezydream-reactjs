/** Every text is written twice, next to each other: ["English", "বাংলা"]. The site is in Bangla at / and in English at /en. */
export type W = readonly [en: string, bn: string];
let bn = true;
export const speak = (lang: "bn" | "en") => { bn = lang === "bn"; };
export const isBn = () => bn;
/** The text in the language of the page. Call it while drawing, not at the top of a file. */
export function t(en: string | W, bangla?: string) { return typeof en === "string" ? (bn ? bangla! : en) : en[bn ? 1 : 0]; }
/** The address of a page in the same language. */
export const to = (page = "") => (bn ? `/${page}` : page ? `/en/${page}` : "/en");
/** The same page in the other language. */
export const other = (page: string) => (bn ? (page ? `/en/${page}` : "/en") : `/${page}`);
const DIGITS = "০১২৩৪৫৬৭৮৯";
export const num = (n: number | string) => (bn ? String(n).replace(/\d/g, (d) => DIGITS[Number(d)]!) : String(n));
