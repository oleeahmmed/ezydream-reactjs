import { BUYERS } from "./buyers";
import { APPS, CLIENTS, QUESTIONS, SITES, STEPS, WALL } from "./content";
import { Icon } from "./icons";
import { num, t, to, type W } from "./lang";
import { ADS, adIcon, adName, NAMES } from "./names";
import { Posters } from "./poster";
import { Head, screen } from "./shared";

/** "What do you run?" The visitor finds the own business, with the problem in the own words. */
export const Buyers = () => (
  <section className="buyers only-d" id="who-are-you">
    <div className="wrap"><div className="card">
      <div className="head"><h2>{t("What do you run?", "আপনি কী চালান?")}</h2><p>{t("Pick your business. We show you what helps you.", "আপনারটা বেছে নিন, আপনার কাজের জিনিসটাই দেখাব।")}</p></div>
      <ul>{BUYERS.map((b) => <li key={b.key}><a href={to(`for-${b.key}`)}><Icon name={b.icon} size={28} /><span><b>{t(b.name)}</b>{t(b.says)}</span><Icon name="right" size={16} /></a></li>)}</ul>
    </div></div>
  </section>
);

/** The wall of thumbnails: all of them, or some with short links to the others. */
export function Solutions({ only, big }: { only?: string[]; big?: boolean }) {
  const shown = only ? ADS.filter((n) => only.includes(n.key)) : ADS, rest = ADS.filter((n) => !shown.includes(n));
  return (
    <section className="solutions pale">
      <div className="wrap">
        <Head big={big} title={["Which problem do you want to solve?", "কোন সমস্যার সমাধান চান?"]} text={["Take one part or all of them. They work together, so nothing is typed twice.", "একটা নিন বা সব নিন। সব একসাথে চলে, তাই এক জিনিস দুইবার লিখতে হয় না।"]} />
        <Posters ads={shown} lead />
        {rest.length > 0 && <div className="others only-d">{rest.map((s) => <a key={s.key} href={to(s.to ?? s.key)}><Icon name={adIcon(s)} size={20} />{adName(s)}</a>)}</div>}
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

const ON_PHONE: W[] = [["See today's sales from home", "বাসা থেকে আজকের বিক্রি দেখুন"], ["Say yes or no to a leave request", "ছুটির আবেদনে হ্যাঁ বা না বলুন"], ["Sell from the phone at a fair or a market", "মেলা বা বাজারে ফোন দিয়েই বিক্রি করুন"], ["Call a customer with one tap", "এক চাপে কাস্টমারকে ফোন দিন"]];
export function Phones() {
  return (
    <section className="phones">
      <div className="wrap">
        <div className="words">
          <h2>{t("Your business on your phone", "আপনার ব্যবসা আপনার ফোনে")}</h2>
          <p>{t("Big buttons and simple pages, made for one hand.", "বড় বাটন, সহজ পাতা, এক হাতেই চালানো যায়।")}</p>
          <ul>{ON_PHONE.map((x) => <li key={x[0]}><Icon name="tick" size={16} weight="bold" />{t(x)}</li>)}</ul>
        </div>
        <div className="three" data-scroll>{["crm", "erp", "pos"].map((n) => <img key={n} src={`/sys/${n}-m-840.webp`} srcSet={`/sys/${n}-m-420.webp 420w, /sys/${n}-m-840.webp 840w`} sizes="(max-width: 900px) 44vw, 250px" width="420" height="909" alt={t(NAMES.find((s) => s.key === n)!.name)} loading="lazy" decoding="async" />)}</div>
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

export function Clients() {
  return (
    <section className="clients pale">
      <div className="wrap">
        <Head title={["Some of our customers", "আমাদের কয়েকজন কাস্টমার"]} text={["And what we made for them.", "আর তাদের জন্য যা বানিয়েছি।"]} />
        <ul>{CLIENTS.map((c) => <li key={c.name}><span className="pic"><img src={`/clients/${c.logo}.webp`} alt="" className={c.tall ? "tall" : ""} loading="lazy" decoding="async" /></span><b>{c.name}</b><span>{t(c.work)}{c.place && `, ${t(c.place)}`}</span></li>)}</ul>
      </div>
    </section>
  );
}

export function Steps() {
  return <section className="steps"><div className="wrap"><Head title={["How we work with you", "কাজ কীভাবে হয়"]} text={["Four simple steps. We do the hard part.", "চারটা সহজ ধাপ। কঠিন কাজটা আমরা করি।"]} /><ol className="ruled">{STEPS.map((s, i) => <li key={s.name[0]}><i>{num(i + 1)}</i><b>{t(s.name)}</b><span>{t(s.text)}</span></li>)}</ol></div></section>;
}

export function Questions() {
  return <section className="questions"><div className="wrap"><Head title={["Questions people ask", "সবাই যা জানতে চান"]} /><div className="card">{QUESTIONS.map((q) => <details key={q.q[0]}><summary>{t(q.q)}<Icon name="down" size={16} /></summary><p>{t(q.a)}</p></details>)}</div></div></section>;
}
/** Today, and with the software. */
export const Pairs = ({ pairs, name }: { pairs: [W, W][]; name: string }) => (
  <div className="card pairs" role="table" aria-label={t("Problems and what the software does", "সমস্যা ও সমাধান")}><div className="th" role="row"><span role="columnheader">{t("Today", "এখন")}</span><span role="columnheader">{name}</span></div>{pairs.map(([a, b]) => <div role="row" key={a[0]}><span role="cell"><Icon name="x" size={18} weight="bold" />{t(a)}</span><b role="cell"><Icon name="tick" size={18} weight="bold" />{t(b)}</b></div>)}</div>
);
