import { useEffect, useState, type ReactNode, type RefObject } from "react";
import { CONTACT } from "./content";
import { Icon } from "./icons";

export const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
/** Picture number `n` of a system, in three sizes. */
export const screen = (key: string, n: number) => ({ src: `/sys/${key}-${n}-1440.webp`, srcSet: [720, 1440, 2400].map((w) => `/sys/${key}-${n}-${w}.webp ${w}w`).join(", ") });
export const chat = (text?: string) => `https://wa.me/${CONTACT.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
export const tel = (n: string) => `tel:${n.replace(/[^+\d]/g, "")}`;

/** The words above a part of the page. The first one on a page is "big". */
export const Head = ({ title, text, big, children }: { title: string; text?: string; big?: boolean; children?: ReactNode }) => <div className={big ? "head big" : "head"}><div>{big ? <h1>{title}</h1> : <h2>{title}</h2>}{text && <p>{text}</p>}</div>{children}</div>;
/** Tells whether something is on the screen, so that moving things rest when nobody sees them. */
export function useSeen<E extends Element>(ref: RefObject<E | null>, margin = "0px") {
  const [seen, set] = useState(false);
  useEffect(() => { const o = new IntersectionObserver(([e]) => set(e!.isIntersecting), { rootMargin: margin }); o.observe(ref.current!); return () => o.disconnect(); }, [ref, margin]);
  return seen;
}
export const Dots = () => <span className="dots" aria-hidden><i /><i /><i /></span>;

/** A word that is copied with one click. */
export function Copy({ text, what }: { text: string; what: string }) {
  const [done, set] = useState(false);
  const copy = () => navigator.clipboard?.writeText(text).then(() => { set(true); setTimeout(() => set(false), 1600); }).catch(() => {});
  return <button className={done ? "copy done" : "copy"} onClick={copy} aria-label={`Copy the ${what} ${text}`}><code>{text}</code><Icon name={done ? "tick" : "copy"} size={15} /><span role="status">{done ? "Copied" : ""}</span></button>;
}
