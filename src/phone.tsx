import { useEffect, useRef, useState } from "react";
import { BUYERS, buyerOf } from "./buyers";
import { STORY } from "./content";
import { Icon } from "./icons";
import { t, to, type W } from "./lang";
import { ADS, adIcon, adName, demoLink, nameOf, NAMES, type Ad } from "./names";
import { art, calm, Mark, useSeen } from "./shared";

/* The website on a phone is an app of its own, like the ERP: one thing on each screen, everything within reach of the thumb.
   These parts are only seen on a phone (only-m); their computer version has the class only-d. The looks are in phone.css. */

/** The first screen: tap your business, and the card below is about you. Swiping the cards does the same. */
export function Finder() {
  const track = useRef<HTMLDivElement>(null), chips = useRef<HTMLDivElement>(null), [at, set] = useState(0);
  const slide = (box: HTMLElement, e: HTMLElement) => box.scrollTo({ left: e.offsetLeft - (box.clientWidth - e.offsetWidth) / 2, behavior: calm() ? "auto" : "smooth" });
  const pick = (i: number) => slide(track.current!, track.current!.children[i] as HTMLElement);
  const moved = () => { const b = track.current!, mid = b.scrollLeft + b.clientWidth / 2, i = [...b.children].findIndex((e) => { const c = e as HTMLElement; return c.offsetLeft + c.offsetWidth + 6 > mid; }); if (i >= 0 && i !== at) { set(i); slide(chips.current!, chips.current!.children[i] as HTMLElement); } };
  return (
    <section className="finder only-m" aria-labelledby="finder">
      <h2 id="finder">{t("What do you run?", "আপনি কী চালান?")}</h2>
      <div className="chips" ref={chips}>{BUYERS.map((b, i) => <button key={b.key} aria-pressed={i === at} onClick={() => pick(i)}><i><Icon name={b.icon} size={26} /></i>{t(b.name)}</button>)}</div>
      <div className="track" ref={track} onScroll={moved}>{BUYERS.map((b) => (
        <article key={b.key}>
          <p>{t(b.says)}?</p>
          <h3><a href={to(`for-${b.key}`)}><Mark text={b.title} /></a></h3>
          <img {...art(b.use[0]!)} sizes="86vw" alt="" loading="lazy" decoding="async" />
          <div><a className="btn gold" href={demoLink(b.use[0]!)} target="_blank" rel="noreferrer"><Icon name="play" size={17} weight="bold" />{t("Open the free demo", "ফ্রি ডেমো দেখুন")}</a><span>{t("More", "বিস্তারিত")}<Icon name="right" size={16} /></span></div>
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
    <li key={a.key}><a href={open ? demoLink(a.key) : to(a.to ?? a.key)} {...(open ? { target: "_blank", rel: "noreferrer" } : {})}><img {...art(a.key)} sizes="132px" alt="" loading="lazy" decoding="async" /><span><b>{adName(a)}</b>{n ? t(n.line) : t(a.ticks[0])}</span>{open ? <em>{t("Open", "খুলুন")}</em> : <Icon name="right" size={18} />}</a></li>
  ); })}</ul>
);

/** One sale goes through the company, told like a story: tap the right side for the next picture, the left side for the one before. */
export function Story() {
  const box = useRef<HTMLElement>(null), seen = useSeen(box, "-30% 0px"), [at, set] = useState(0), [still, stop] = useState(false), n = STORY.length, s = STORY[at]!;
  const go = (d: number) => { stop(true); set((i) => (i + d + n) % n); };
  useEffect(() => { if (!seen || still || calm()) return; const w = setTimeout(() => set((i) => (i + 1) % n), 4500); return () => clearTimeout(w); }, [seen, still, at, n]);
  return (
    <section className="tale only-m" ref={box}>
      <h2>{t("Sell one thing, and the whole company knows", "একটা বিক্রি হলেই পুরো কোম্পানি জেনে যায়")}</h2>
      <div className="panel">
        <ol className={seen && !still ? "bars run" : "bars"} aria-hidden>{STORY.map((x, i) => <li key={x.key} className={i < at ? "done" : i === at ? "now" : ""} />)}</ol>
        <div className="say" aria-live={still ? "polite" : "off"}><b>{t(s.name)}</b><p>{t(s.text)}</p></div>
        <div className="shots">{STORY.map((x, i) => <img key={x.key} className={i === at ? "on" : ""} src={`/sys/${x.key}-m-840.webp`} srcSet={`/sys/${x.key}-m-420.webp 420w, /sys/${x.key}-m-840.webp 840w`} sizes="64vw" width="420" height="909" alt={i === at ? t(NAMES.find((y) => y.key === x.key)!.name) : ""} loading="lazy" decoding="async" />)}</div>
        <button className="before" onClick={() => go(-1)} aria-label={t("Picture before", "আগের ছবি")} /><button className="after" onClick={() => go(1)} aria-label={t("Next picture", "পরের ছবি")} />
      </div>
    </section>
  );
}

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

const TITLES: Record<string, W> = { demo: ["Live demo", "লাইভ ডেমো"], software: ["Software", "সফটওয়্যার"], "ai-agents": ["AI agents", "AI এজেন্ট"], websites: ["Websites", "ওয়েবসাইট"], clients: ["Clients", "ক্লায়েন্ট"], about: ["About us", "আমাদের কথা"], contact: ["Contact", "যোগাযোগ"], terms: ["Terms", "শর্তাবলি"], privacy: ["Privacy", "গোপনীয়তা"] };
/** What the bar on top says instead of the logo, once you are inside. */
export const Back = ({ at }: { at: string }) => (
  <div className="back only-m"><a href={to()} aria-label={t("Back", "পেছনে")} onClick={(e) => { if (document.referrer.startsWith(location.origin) && history.length > 1) { e.preventDefault(); history.back(); } }}><Icon name="right" size={22} style={{ rotate: "180deg" }} /></a><b>{t(nameOf(at)?.name ?? buyerOf(at)?.name ?? TITLES[at] ?? ["EzyDream", "EzyDream"])}</b></div>
);
