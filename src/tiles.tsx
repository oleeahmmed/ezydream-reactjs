import { useState } from "react";
import { Icon } from "./icons";
import { num, t, to } from "./lang";
import { adIcon, ADS, adName, demoLink, NAMES, nameOf, type Ad } from "./names";
import { fromText, startOf } from "./price";
import { art, plain } from "./shared";

/** A system as a card of the ERP: the problem, three answers and its real page. */
export const Tiles = ({ ads }: { ads: Ad[] }) => (
  <div className="tiles slide">{ads.map((ad) => { const n = nameOf(ad.key), name = adName(ad); return (
    <article key={ad.key} className="tile">
      <h3><a href={to(ad.to ?? ad.key)}><Icon name={adIcon(ad)} size={20} />{name}</a></h3>
      <p>{plain(t(ad.head))}</p>
      <ul>{ad.ticks.map((x) => <li key={x[0]}><Icon name="tick" size={15} weight="bold" />{t(x)}</li>)}</ul>
      <div className="foot"><b>{startOf(ad.key) ? t(fromText(startOf(ad.key))) : t("Made to order", "অর্ডার অনুযায়ী")}</b>{n && <a className="btn" href={demoLink(ad.key)} target="_blank" rel="noreferrer" aria-label={t(`Open the demo: ${name}`, `ডেমো খুলুন: ${name}`)}><Icon name="play" size={14} weight="bold" />{t("Demo", "ডেমো")}</a>}</div>
      <div className="peek">{n ? <img src={`/sys/${ad.key}-1-720.webp`} srcSet={`/sys/${ad.key}-1-720.webp 720w, /sys/${ad.key}-1-1440.webp 1440w`} sizes="560px" width="1440" height="900" alt={t(`${name} software, a real page`, `${name} সফটওয়্যারের আসল পাতা`)} loading="lazy" decoding="async" /> : <img className="drawn" {...art(ad.key)} sizes="400px" alt="" loading="lazy" decoding="async" />}</div>
    </article>
  ); })}</div>
);

/** All systems on one page, the way the ERP shows its apps. The one under the mouse shows its page on the right. */
export function Catalogue() {
  const list = NAMES.filter((n) => n.key !== "erp"), [at, set] = useState("pos"), now = nameOf(at)!, ad = ADS.find((a) => a.key === at);
  return (
    <section className="catalogue only-d pale"><div className="wrap">
      <div className="head"><div><h2>{t("Small and medium business: take only the part you need", "ছোট ও মাঝারি ব্যবসা: যেটুকু দরকার, শুধু সেটুকু নিন")}</h2><p>{t(`${list.length} systems, from Tk 500 a month. They work together, so you can add another one later.`, `${num(list.length)}টা সফটওয়্যার, মাসে ৫০০ টাকা থেকে। সব একসাথে চলে, তাই পরে আরেকটা যোগ করা যায়।`)}</p></div><a className="btn" href={to("software")}>{t("See all software", "সব সফটওয়্যার")}<Icon name="right" size={15} /></a></div>
      <div className="shell">
        <nav aria-label={t("Software", "সফটওয়্যার")}>{list.map((n) => <a key={n.key} href={to(n.key)} className={n.key === at ? "on" : ""} onPointerEnter={() => set(n.key)} onFocus={() => set(n.key)}><Icon name={n.icon} size={19} />{t(n.name)}</a>)}</nav>
        <div className="page">
          <header><div><h3>{t(now.name)}</h3><p>{t(now.line)}</p></div><b>{t(fromText(startOf(at)))}</b><a className="btn main" href={demoLink(at)} target="_blank" rel="noreferrer"><Icon name="play" size={14} weight="bold" />{t("Free demo", "ফ্রি ডেমো")}</a></header>
          {ad && <ul>{ad.ticks.map((x) => <li key={x[0]}><Icon name="tick" size={15} weight="bold" />{t(x)}</li>)}</ul>}
          <img key={at} src={`/sys/${at}-1-1440.webp`} srcSet={`/sys/${at}-1-720.webp 720w, /sys/${at}-1-1440.webp 1440w`} sizes="900px" width="1440" height="900" alt={t(`${now.name[0]} software, a real page`, `${now.name[1]} সফটওয়্যারের আসল পাতা`)} loading="lazy" decoding="async" />
        </div>
      </div>
    </div></section>
  );
}
