import { useEffect, useState, type ReactNode, type RefObject } from "react";
import { buyerOf } from "./buyers";
import { CONTACT } from "./content";
import { Icon } from "./icons";
import { t, type W } from "./lang";
import { count } from "./measure";
import { adName, adOf } from "./names";

/** The two pages for large companies. We show these ERPs ourselves, so their message asks for a demo. */
export const BIG = "erp-implementation", GARMENTS = "garments-erp";
export const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
/** Picture number `n` of a system, in three sizes. */
export const screen = (key: string, n: number) => ({ src: `/sys/${key}-${n}-1440.webp`, srcSet: [720, 1440, 2400].map((w) => `/sys/${key}-${n}-${w}.webp ${w}w`).join(", ") });
export const art = (key: string) => ({ src: `/art/${key}-1200.webp`, srcSet: `/art/${key}-640.webp 640w, /art/${key}-1200.webp 1200w`, width: 1200, height: 675 });
export const chat = (text?: string) => `https://wa.me/${CONTACT.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
/** A form: opens WhatsApp with the message in it. */
export const send = (text: string) => { count("form"); open(chat(text), "_blank", "noopener"); };
export const tel = (n: string) => `tel:${n.replace(/[^+\d]/g, "")}`;
/** The first message on WhatsApp. It already says what the page was about. */
export const hello = (at: string) => {
  const ad = adOf(at), who = buyerOf(at);
  if (at === GARMENTS) return t("Hello EzyDream. We have a garment factory and want to see a demo of the garments ERP.", "হ্যালো EzyDream, আমাদের গার্মেন্টস ফ্যাক্টরি আছে। গার্মেন্টস ERP-র ডেমো দেখতে চাই।");
  if (at === BIG) return t("Hello EzyDream. We are a company and want to see a demo of the ERP.", "হ্যালো EzyDream, আমাদের কোম্পানির জন্য ERP-র ডেমো দেখতে চাই।");
  if (who) return t(`Hello EzyDream. My business: ${who.name[0]}. I want to see a demo.`, `হ্যালো EzyDream, আমার ব্যবসা: ${who.name[1]}। আমি একটা ডেমো দেখতে চাই।`);
  if (ad) { const n = adName(ad); return t(`Hello EzyDream. I want to know more about: ${n}.`, `হ্যালো EzyDream, আমি "${n}" সম্পর্কে জানতে চাই।`); }
  return t("Hello EzyDream. I want to see a demo for my business.", "হ্যালো EzyDream, আমার ব্যবসার জন্য একটা ডেমো দেখতে চাই।");
};
/** Opens the chat on this page, with a question when there is one. */
export const ask = (question = "") => { dispatchEvent(new CustomEvent("ask", { detail: question })); };
/** The words between stars stand out. */
export const Mark = ({ text }: { text: W }) => <>{t(text).split("*").map((x, i) => (i % 2 ? <mark key={i}>{x}</mark> : x))}</>;
export const plain = (text: string) => text.replaceAll("*", "");

/** The words above a part of the page. The first one on a page is "big". */
export const Head = ({ title, text, big, children }: { title: W; text?: W; big?: boolean; children?: ReactNode }) => <div className={big ? "head big" : "head"}><div>{big ? <h1>{t(title)}</h1> : <h2>{t(title)}</h2>}{text && <p>{t(text)}</p>}</div>{children}</div>;
/** Tells whether something is on the screen, so that moving things rest when nobody sees them. */
export function useSeen<E extends Element>(ref: RefObject<E | null>, margin = "0px") {
  const [seen, set] = useState(false);
  useEffect(() => { const o = new IntersectionObserver(([e]) => set(e!.isIntersecting), { rootMargin: margin }); o.observe(ref.current!); return () => o.disconnect(); }, [ref, margin]);
  return seen;
}
export const Dots = () => <span className="dots" aria-hidden><i /><i /><i /></span>;
export const WhatsApp = ({ at, big, children }: { at: string; big?: boolean; children?: ReactNode }) => <a className={big ? "btn big wa" : "btn wa"} href={chat(hello(at))} target="_blank" rel="noreferrer"><Icon name="whatsapp" size={big ? 22 : 18} weight="bold" />{children ?? t("Ask on WhatsApp", "WhatsApp করুন")}</a>;

/** A word that is copied with one click. */
export function Copy({ text, what }: { text: string; what: string }) {
  const [done, set] = useState(false);
  const copy = () => navigator.clipboard?.writeText(text).then(() => { set(true); setTimeout(() => set(false), 1600); }).catch(() => {});
  return <button className={done ? "copy done" : "copy"} onClick={copy} aria-label={t(`Copy the ${what} ${text}`, `${what} কপি করুন: ${text}`)}><code>{text}</code><Icon name={done ? "tick" : "copy"} size={15} /><span role="status">{done ? t("Copied", "কপি হয়েছে") : ""}</span></button>;
}
