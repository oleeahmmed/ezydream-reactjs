import { useEffect, useRef, useState } from "react";
import { BUYERS, buyerOf, pageOf } from "./buyers";
import { Icon } from "./icons";
import { num, t, to, type W } from "./lang";
import { ADS, adIcon, adName, demoLink, nameOf, type Ad } from "./names";
import { fromText, startOf } from "./price";
import { art, calm, Mark } from "./shared";

/* The website on a phone is an app of its own, like the ERP: one thing on each screen, everything within reach of the thumb.
   These parts are only seen on a phone (only-m); their computer version has the class only-d. The looks are in phone.css. */

/** The first screen: tap your business, and the card below is about you. Swiping the cards does the same. */
export function Finder() {
  const track = useRef<HTMLDivElement>(null), chips = useRef<HTMLDivElement>(null), [at, set] = useState(0), [all, open] = useState(false);
  const slide = (box: HTMLElement, e: HTMLElement) => box.scrollTo({ left: e.offsetLeft - (box.clientWidth - e.offsetWidth) / 2, behavior: calm() ? "auto" : "smooth" });
  const pick = (i: number) => { open(false); slide(track.current!, track.current!.children[i] as HTMLElement); };
  const moved = () => { const b = track.current!, mid = b.scrollLeft + b.clientWidth / 2, i = [...b.children].findIndex((e) => { const c = e as HTMLElement; return c.offsetLeft + c.offsetWidth + 6 > mid; }); if (i >= 0 && i !== at) { set(i); slide(chips.current!, chips.current!.children[i] as HTMLElement); } };
  return (
    <section className="finder only-m" aria-labelledby="finder">
      <div className="ask-who"><h2 id="finder">{t("What do you do?", "আপনি কী করেন?")}</h2><button aria-expanded={all} onClick={() => open(!all)}>{all ? t("Show less", "কম দেখান") : t(`See all ${BUYERS.length}`, `সব ${num(BUYERS.length)}টা দেখুন`)}<Icon name="down" size={14} weight="bold" /></button></div>
      <div className={all ? "chips all" : "chips"} ref={chips}>{BUYERS.map((b, i) => <button key={b.key} aria-pressed={i === at} onClick={() => pick(i)}><i><Icon name={b.icon} size={26} /></i>{t(b.name)}</button>)}</div>
      <div className="track" ref={track} onScroll={moved}>{BUYERS.map((b) => (
        <article key={b.key}>
          <p>{t(b.says)}?</p>
          <h3><a href={to(pageOf(b))}><Mark text={b.title} /></a></h3>
          <img {...art(b.use[0]!)} sizes="86vw" alt="" loading="lazy" decoding="async" />
          <div>{nameOf(b.use[0]!) ? <a className="btn gold" href={demoLink(b.use[0]!)} target="_blank" rel="noreferrer"><Icon name="play" size={17} weight="bold" />{t("Open the free demo", "ফ্রি ডেমো দেখুন")}</a> : <a className="btn gold" href={to(pageOf(b))}>{t("See how it looks", "কেমন হবে দেখুন")}</a>}<span>{t("More", "বিস্তারিত")}<Icon name="right" size={16} /></span></div>
        </article>
      ))}</div>
    </section>
  );
}

/** All products as the icons of an app. */
export const Launcher = ({ at }: { at?: string }) => <ul className="launcher">{ADS.map((a) => { const page = a.to ?? a.key; return <li key={a.key}><a href={to(page)} aria-current={page === at ? "page" : undefined}><i><Icon name={adIcon(a)} size={27} /></i>{adName(a)}</a></li>; })}</ul>;

/** Products under each other, as in a store for apps. With `open` the button starts the demo. */
export const Rows = ({ ads, open }: { ads: Ad[]; open?: boolean }) => (
  <ul className="store only-m">{ads.map((a) => { const n = nameOf(a.key); return (
    <li key={a.key}><a href={open ? demoLink(a.key) : to(a.to ?? a.key)} {...(open ? { target: "_blank", rel: "noreferrer" } : {})}><img {...art(a.key)} sizes="132px" alt="" loading="lazy" decoding="async" /><span><b>{adName(a)}</b>{n ? t(n.line) : t(a.ticks[0])}{n && <small>{t(fromText(startOf(a.key)))}</small>}</span>{open ? <em>{t("Open", "খুলুন")}</em> : <Icon name="right" size={18} />}</a></li>
  ); })}</ul>
);

/** The tabs of a long page. They stay on top and show where you are. */
export function Jump({ tabs }: { tabs: [string, W][] }) {
  const [at, set] = useState(tabs[0]![0]), nav = useRef<HTMLElement>(null);
  useEffect(() => {
    const o = new IntersectionObserver((all) => { for (const e of all) if (e.isIntersecting) set(e.target.id); }, { rootMargin: "-25% 0px -70% 0px" });
    tabs.forEach(([id]) => { const e = document.getElementById(id); if (e) o.observe(e); }); return () => o.disconnect();
  }, []);
  useEffect(() => { const b = nav.current!, e = b.querySelector<HTMLElement>("[aria-current]"); if (e) b.scrollTo({ left: e.offsetLeft - 60, behavior: calm() ? "auto" : "smooth" }); }, [at]);
  return <nav className="jump only-m" ref={nav} aria-label={t("Parts of this page", "এই পাতার অংশ")}>{tabs.map(([id, name]) => <a key={id} href={`#${id}`} onClick={(e) => { e.preventDefault(); document.getElementById(id)?.scrollIntoView({ behavior: calm() ? "auto" : "smooth" }); history.replaceState(null, "", `#${id}`); }} aria-current={id === at ? "true" : undefined}>{t(name)}</a>)}</nav>;
}

const TITLES: Record<string, W> = { "garments-erp": ["Garments ERP", "গার্মেন্টস ERP"], "erp-implementation": ["ERP for companies", "বড় কোম্পানির ERP"], why: ["Why EzyDream", "কেন আমরা"], demo: ["Live demo", "লাইভ ডেমো"], software: ["Software", "সফটওয়্যার"], "ai-agents": ["AI agents", "AI এজেন্ট"], websites: ["Websites", "ওয়েবসাইট"], clients: ["Clients", "ক্লায়েন্ট"], about: ["About us", "আমাদের কথা"], contact: ["Contact", "যোগাযোগ"], terms: ["Terms", "শর্তাবলি"], privacy: ["Privacy", "গোপনীয়তা"], refund: ["Refund and cancelling", "টাকা ফেরত ও বাতিল"], pricing: ["Price", "দাম"], faq: ["Questions", "প্রশ্ন ও উত্তর"], support: ["Support", "সাপোর্ট"] };
/** What the bar on top says instead of the logo, once you are inside. */
export const Back = ({ at }: { at: string }) => (
  <div className="back only-m"><a href={to()} aria-label={t("Back", "পেছনে")} onClick={(e) => { if (document.referrer.startsWith(location.origin) && history.length > 1) { e.preventDefault(); history.back(); } }}><Icon name="right" size={22} style={{ rotate: "180deg" }} /></a><b>{t(nameOf(at)?.name ?? buyerOf(at)?.name ?? TITLES[at] ?? ["EzyDream", "EzyDream"])}</b></div>
);
