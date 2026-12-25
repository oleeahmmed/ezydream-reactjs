import { APPS, CLIENTS, SITES, STEPS, WALL } from "./content";
import { Icon } from "./icons";
import { NAMES, type Name } from "./names";
import { Head, screen } from "./shared";

/** One system as a card. Its picture turns a little towards the mouse. */
export const Card = ({ s, size = "", text }: { s: Name; size?: string; text?: string }) => (
  <a href={`/${s.key}`} className={`sys ${size}`} data-tilt>
    <span className="say"><Icon name={s.icon} size={22} /><b>{s.name}</b><span>{text ?? s.line}</span>{size === "first" && <em>See the full ERP<Icon name="right" size={16} /></em>}</span>
    <span className="cut"><img {...screen(s.key, 1)} sizes={size === "first" ? "(max-width: 760px) 640px, 900px" : "(max-width: 760px) 640px, 720px"} width="1440" height="900" alt={`${s.name} on the screen`} loading="lazy" decoding="async" /></span>
  </a>
);

/** The wall of systems: all 12, or some of them with short links to the others. */
export function Solutions({ only, big }: { only?: string[]; big?: boolean }) {
  const shown = only ? NAMES.filter((n) => only.includes(n.key)) : NAMES, rest = NAMES.filter((n) => !shown.includes(n));
  return (
    <section className="solutions pale">
      <div className="wrap">
        <Head big={big} title="A system for every business" text="Take one, or take them all. They work together, so you never type the same thing twice." />
        <div className="wall slide">{shown.map((s, i) => <Card key={s.key} s={s} size={i === 0 ? "first" : s.key === "pos" ? "broad" : ""} text={i === 0 ? "Sales, stock, factory, accounts and staff work together. You write something once, and every other part knows it." : undefined} />)}</div>
        {rest.length > 0 && <div className="others">{rest.map((s) => <a key={s.key} href={`/${s.key}`}><Icon name={s.icon} size={20} />{s.name}</a>)}</div>}
      </div>
    </section>
  );
}

export function Apps() {
  return (
    <section className="apps">
      <div className="slope" aria-hidden data-scroll><div>{WALL.map((col, i) => <div key={i} className="col">{col.map((n) => { const [k, no] = n.split("-"); return <img key={n} {...screen(k!, Number(no))} sizes="(max-width: 900px) 70vw, 34vw" width="1440" height="900" alt="" loading="lazy" decoding="async" />; })}</div>)}</div></div>
      <div className="wrap">
        <Head title="Everything that is inside" text="Start with one or two parts. Add the others when your business grows." />
        <div className="groups">{APPS.map((g) => (
          <div className="card" key={g.group}><h3>{g.group}</h3><ul>{g.list.map(([icon, name, text, page]) => {
            const inside = <><Icon name={icon} size={20} /><span><b>{name}</b>{text}</span></>;
            return <li key={name}>{page ? <a href={`/${page}`}>{inside}<Icon name="right" size={14} /></a> : <div>{inside}</div>}</li>;
          })}</ul></div>
        ))}</div>
      </div>
    </section>
  );
}

export function Phones() {
  return (
    <section className="phones">
      <div className="wrap">
        <div className="words">
          <h2>Your business on your phone</h2>
          <p>Big buttons and simple pages, made for one hand.</p>
          <ul>{["See today's sales from home", "Say yes or no to a leave request", "Sell from the phone at a fair or a market", "Call a customer with one tap"].map((x) => <li key={x}><Icon name="tick" size={16} weight="bold" />{x}</li>)}</ul>
        </div>
        <div className="three" data-scroll>{([["crm", "Sales on a phone"], ["erp", "Dashboard on a phone"], ["pos", "Shop counter on a phone"]] as const).map(([n, alt]) => <img key={n} src={`/sys/${n}-m-840.webp`} srcSet={`/sys/${n}-m-420.webp 420w, /sys/${n}-m-840.webp 840w`} sizes="(max-width: 900px) 44vw, 250px" width="420" height="909" alt={alt} loading="lazy" decoding="async" />)}</div>
      </div>
    </section>
  );
}

export function Sites({ big }: { big?: boolean }) {
  return (
    <section className="sites">
      <div className="wrap">
        <Head big={big} title="Websites we made" text="All of them are online now. Click one to open it." />
        <div className="shelf slide">
          {SITES.map((s) => (
            <a key={s.key} href={s.url} target="_blank" rel="noreferrer" className="card site" data-tilt>
              <div className="pan"><img src={`/sites/${s.key}-1080.webp`} srcSet={`/sites/${s.key}-640.webp 640w, /sites/${s.key}-1080.webp 1080w`} sizes="(max-width: 900px) 92vw, 380px" alt={`Home page of ${s.name}`} loading="lazy" decoding="async" /><img className="mob" src={`/sites/${s.key}-m.webp`} width="420" height="909" alt="" loading="lazy" decoding="async" /></div>
              <div className="foot"><span><b>{s.name}</b>{s.text}</span><Icon name="out" size={18} /></div>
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
        <Head title="Some of our customers" text="And what we made for them." />
        <ul>{CLIENTS.map((c) => <li key={c.name}><span className="pic"><img src={`/clients/${c.logo}.webp`} alt="" className={c.tall ? "tall" : ""} loading="lazy" decoding="async" /></span><b>{c.name}</b><span>{c.work}{c.place && `, ${c.place}`}</span></li>)}</ul>
      </div>
    </section>
  );
}

export function Steps() {
  return <section className="steps"><div className="wrap"><Head title="How we work with you" text="Four simple steps. We do the hard part." /><ol className="ruled">{STEPS.map((s, i) => <li key={s.name}><i>{i + 1}</i><b>{s.name}</b><span>{s.text}</span></li>)}</ol></div></section>;
}
