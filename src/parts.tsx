import { useEffect, useRef, useState } from "react";
import { APPS, CLIENTS, SITES, STEPS, WALL } from "./content";
import { Icon } from "./icons";
import { num, t, to, type W } from "./lang";
import { ADS } from "./names";
import { Tiles } from "./tiles";
import { chat, Head, hello, screen, useSeen } from "./shared";

/** The wall of thumbnails: all of them, or some first and a button for the others. The others are in the page from the start, so that Google sees them too. */
export function Solutions({ only, big }: { only?: string[]; big?: boolean }) {
  const [all, open] = useState(false), shown = only ? ADS.filter((n) => only.includes(n.key)) : ADS, rest = ADS.filter((n) => !shown.includes(n));
  return (
    <section className="solutions pale">
      <div className="wrap">
        <Head big={big} title={big ? ["Business software for every kind of work", "সব ধরনের ব্যবসার সফটওয়্যার"] : ["Which problem shall we take away?", "কোন ঝামেলাটা আগে দূর করবেন?"]} text={["Take one part or all of them. They work together, so nothing is typed twice.", "একটা নিন বা সব নিন। সব একসাথে চলে, তাই এক জিনিস দুইবার লিখতে হয় না।"]} />
        <Tiles ads={shown} />
        {rest.length > 0 && <><div className="rest" id="rest" hidden={!all}><Tiles ads={rest} /></div>
          <button className="btn big load" aria-expanded={all} aria-controls="rest" onClick={() => open(!all)}>{all ? t("Show less", "কম দেখান") : t(`Show ${rest.length} more`, `আরও ${num(rest.length)}টা দেখুন`)}<Icon name="down" size={18} weight="bold" /></button></>}
      </div>
    </section>
  );
}

export function Apps() {
  return (
    <section className="apps">
      <div className="slope" aria-hidden data-scroll><div>{WALL.map((col, i) => <div key={i} className="col">{col.map((n) => { const [k, no] = n.split("-"); return <img key={n} {...screen(k!, Number(no))} sizes="(max-width: 900px) 70vw, 34vw" width="1440" height="900" alt="" loading="lazy" decoding="async" />; })}</div>)}</div></div>
      <div className="wrap">
        <Head title={["Everything that is inside", "ভিতরে যা যা আছে"]} text={["Start with one or two parts. Add the others when your business grows.", "এক-দুইটা অংশ দিয়ে শুরু করুন। ব্যবসা বাড়লে বাকিগুলো যোগ করবেন।"]} />
        <div className="groups">{APPS.map((g) => (
          <div className="card" key={g.group[0]}><h3>{t(g.group)}</h3><ul>{g.list.map(([icon, name, text, page]) => {
            const inside = <><Icon name={icon} size={20} /><span><b>{t(name)}</b>{t(text)}</span></>;
            return <li key={name[0]}>{page ? <a href={to(page)}>{inside}<Icon name="right" size={14} /></a> : <div>{inside}</div>}</li>;
          })}</ul></div>
        ))}</div>
      </div>
    </section>
  );
}

export function Sites() {
  return (
    <section className="sites">
      <div className="wrap">
        <Head title={["Websites we made", "আমাদের বানানো ওয়েবসাইট"]} text={["All of them are online now. Click one to open it.", "সবগুলো এখন অনলাইনে চলছে। ক্লিক করে খুলে দেখুন।"]} />
        <div className="shelf slide">
          {SITES.map((s) => (
            <a key={s.key} href={s.url} target="_blank" rel="noreferrer" className="card site" data-tilt>
              <div className="pan"><img src={`/sites/${s.key}-1080.webp`} srcSet={`/sites/${s.key}-640.webp 640w, /sites/${s.key}-1080.webp 1080w`} sizes="(max-width: 900px) 92vw, 380px" alt={s.name} loading="lazy" decoding="async" /><img className="mob" src={`/sites/${s.key}-m.webp`} width="420" height="909" alt="" loading="lazy" decoding="async" /></div>
              <div className="foot"><span><b>{s.name}</b>{t(s.text)}</span><Icon name="out" size={18} /></div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Clients({ title = ["Some of our customers", "আমাদের কয়েকজন কাস্টমার"], text = ["And what we made for them.", "আর তাদের জন্য যা বানিয়েছি।"] }: { title?: W; text?: W }) {
  return (
    <section className="clients pale">
      <div className="wrap">
        <Head title={title} text={text} />
        <ul>{CLIENTS.map((c) => <li key={c.name}><span className="pic"><img src={`/clients/${c.logo}.webp`} alt="" className={c.tall ? "tall" : ""} loading="lazy" decoding="async" /></span><b>{c.name}</b><span>{t(c.work)}{c.place && `, ${t(c.place)}`}</span></li>)}</ul>
      </div>
    </section>
  );
}

export function Steps() {
  return <section className="steps"><div className="wrap"><Head title={["How we work with you", "কাজ কীভাবে হয়"]} text={["Four simple steps. We do the hard part.", "চারটা সহজ ধাপ। কঠিন কাজটা আমরা করি।"]} /><ol className="ruled">{STEPS.map((s, i) => <li key={s.name[0]}><i>{num(i + 1)}</i><b>{t(s.name)}</b><span>{t(s.text)}</span></li>)}</ol></div></section>;
}

/** Today, and with the software. */
export function Fixes({ title, pairs, at }: { title: W; pairs: [W, W][]; at: string }) {
  const box = useRef<HTMLElement>(null), seen = useSeen(box, "-25% 0px"), [on, set] = useState(false);
  useEffect(() => { if (seen) set(true); }, [seen]);
  return (
    <section className={on ? "fixes on" : "fixes"} id="problems" ref={box}><div className="wrap">
      <Head title={title}><a className="btn big gold" href={chat(`${hello(at)} ${t("My problem is: ", "আমার সমস্যা: ")}`)} target="_blank" rel="noreferrer"><Icon name="whatsapp" size={20} weight="bold" />{t("Tell us your own problem", "আপনার সমস্যাটা লিখুন")}</a></Head>
      <ul className={pairs.length % 2 ? "by3" : undefined}>{pairs.map(([a, b]) => <li key={a[0]}><p><Icon name="x" size={17} weight="bold" /><span><s>{t(a)}</s></span></p><b><Icon name="tick" size={17} weight="bold" /><span>{t(b)}</span></b></li>)}</ul>
    </div></section>
  );
}
