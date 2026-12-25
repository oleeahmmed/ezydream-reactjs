import { useEffect, useRef, useState, type CSSProperties, type FormEvent, type RefObject } from "react";
import { APPS, CALL, CLIENTS, CONTACT, HELPERS, LEADERS, ORDER, PARTS, QUESTIONS, SERVICES, SITES, STEPS, TEAM, WALL } from "./content";
import { Icon } from "./icons";
import type { Scene } from "./scene";
import { voice } from "./voice";

const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
const erp = (n: string) => ({ src: `erp/${n}-1200.webp`, srcSet: `erp/${n}-640.webp 640w, erp/${n}-1200.webp 1200w, erp/${n}-2400.webp 2400w` });
const chat = (text?: string) => `https://wa.me/${CONTACT.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
const tel = (n: string) => `tel:${n.replace(/[^+\d]/g, "")}`;
type Show = (tab?: string) => void;

/** Tells whether something is on the screen, so that moving things rest when nobody sees them. */
function useSeen<E extends Element>(ref: RefObject<E | null>, margin = "0px") {
  const [seen, set] = useState(false);
  useEffect(() => { const o = new IntersectionObserver(([e]) => set(e!.isIntersecting), { rootMargin: margin }); o.observe(ref.current!); return () => o.disconnect(); }, [ref, margin]);
  return seen;
}

const Logo = ({ go }: { go?: () => void }) => <a className="logo" href="#start" aria-label="EzyDream Limited, to the top" onClick={go}><img src="mark.webp" alt="" width="192" height="127" /><span>EzyDream<small> Limited</small></span></a>;

const LINKS = [["software", "Software", "stack"], ["agents", "AI agents", "headset"], ["websites", "Websites", "globe"], ["clients", "Our clients", "handshake"], ["company", "About us", "buildings"]] as const;
/** Which part of the page is on the screen now. */
function useHere() {
  const [here, set] = useState("");
  useEffect(() => {
    const o = new IntersectionObserver((es) => es.forEach((e) => { const id = (e.target as HTMLElement).dataset.nav!; if (e.isIntersecting) set(id); }), { rootMargin: "-45% 0px -54% 0px" });
    document.querySelectorAll("[data-nav]").forEach((e) => o.observe(e)); return () => o.disconnect();
  }, []);
  return here;
}

function Header({ show }: { show: Show }) {
  const [open, set] = useState(false), [drop, setDrop] = useState(false), box = useRef<HTMLDivElement>(null), here = useHere();
  const shut = () => { set(false); setDrop(false); };
  useEffect(() => {
    if (!open && !drop) return;
    const key = (e: KeyboardEvent) => e.key === "Escape" && shut(), out = (e: globalThis.PointerEvent) => { if (!box.current?.contains(e.target as Node)) setDrop(false); };
    addEventListener("keydown", key); addEventListener("pointerdown", out); if (open) document.body.style.overflow = "hidden";
    return () => { removeEventListener("keydown", key); removeEventListener("pointerdown", out); document.body.style.overflow = ""; };
  }, [open, drop]);
  return (
    <header className={open ? "top open" : "top"}>
      <div className="wrap">
        <Logo go={shut} />
        <nav className="bar" aria-label="Main">
          <div ref={box}>
            <button className={here === "software" ? "on" : ""} aria-expanded={drop} aria-controls="drop" onClick={() => setDrop(!drop)}>Software<Icon name="down" size={12} weight="bold" /></button>
            <div className="drop" id="drop" hidden={!drop}>
              <div className="cols">{APPS.map((g) => <div key={g.group}><b>{g.group}</b>{g.list.map(([icon, name, , tab]) => <a key={name} href={tab ? "#software" : "#apps"} onClick={() => { shut(); show(tab); }}><Icon name={icon} />{name}</a>)}</div>)}</div>
              <p><span>Take only what you need. Add more later.</span><a href="#contact" onClick={shut}>Ask us which one you need<Icon name="right" size={14} /></a></p>
            </div>
          </div>
          {LINKS.slice(1).map(([id, name]) => <a key={id} href={`#${id}`} className={here === id ? "on" : ""}>{name}</a>)}
        </nav>
        <a className="call-us" href={tel(CONTACT.phones[0])}><Icon name="phone" size={16} />{CONTACT.phones[0]}</a>
        <a className="btn main" href="#contact" onClick={shut}>Book a demo</a>
        <button className="burger" aria-label={open ? "Close the menu" : "Open the menu"} aria-expanded={open} aria-controls="menu" onClick={() => set(!open)}><Icon name={open ? "x" : "list"} size={22} /></button>
      </div>
      <nav id="menu" className="sheet" aria-label="Menu" hidden={!open}>
        <div className="rows">{LINKS.map(([id, name, icon]) => <a key={id} href={`#${id}`} onClick={shut}><Icon name={icon} size={20} />{name}<Icon name="right" size={16} /></a>)}</div>
        <div className="rows"><a href={tel(CONTACT.phones[0])}><Icon name="phone" size={20} />{CONTACT.phones[0]}</a><a href={chat()} target="_blank" rel="noreferrer"><Icon name="whatsapp" size={20} />WhatsApp</a></div>
        <a className="btn main big" href="#contact" onClick={shut}>Book a demo</a>
      </nav>
    </header>
  );
}

function Floor() {
  const ref = useRef<HTMLCanvasElement>(null), scene = useRef<Scene | null>(null), [ready, set] = useState(false), seen = useSeen(ref);
  useEffect(() => {
    let gone = false; const canvas = ref.current!; const save = (navigator as { connection?: { saveData?: boolean } }).connection?.saveData; if (save) return;
    const size = () => scene.current?.size(), point = (e: globalThis.PointerEvent) => e.pointerType === "mouse" && scene.current?.point((e.clientX / innerWidth) * 2 - 1, (e.clientY / innerHeight) * 2 - 1);
    // The words come first. The scene is fetched when the browser has nothing else to do; until then there is a picture of it.
    const begin = () => import("./scene").then((m) => m.build(canvas, calm())).then((s) => { if (gone) return s.stop(); scene.current = s; set(true); }).catch(() => {});
    const later = () => ("requestIdleCallback" in window ? requestIdleCallback(begin, { timeout: 1500 }) : setTimeout(begin, 400));
    if (document.readyState === "complete") later(); else addEventListener("load", later, { once: true });
    const o = new ResizeObserver(size); o.observe(canvas); addEventListener("pointermove", point, { passive: true });
    return () => { gone = true; o.disconnect(); removeEventListener("pointermove", point); scene.current?.stop(); scene.current = null; };
  }, []);
  useEffect(() => { const go = () => scene.current?.play(seen && !document.hidden); go(); document.addEventListener("visibilitychange", go); return () => document.removeEventListener("visibilitychange", go); }, [seen, ready]);
  return (
    <div className={ready ? "floor ready" : "floor"}>
      <picture><source media="(max-width: 719px)" srcSet="floor-m.webp" /><source media="(max-width: 1099px)" srcSet="floor-t.webp" /><img src="floor.webp" alt="" /></picture>
      <canvas ref={ref} role="img" aria-label="A call goes to the AI voice agent, becomes a sales order, takes goods from the stock and shows on the owner's dashboard and phone" />
    </div>
  );
}

function Hero() {
  return (
    <section className="hero" id="start">
      <div className="wrap">
        <div className="words">
          <h1>Easy software to run your business</h1>
          <p>Sales, stock, accounts, staff and salary in one place. And AI that picks up your phone and does the typing.</p>
          <div className="row"><a className="btn main big" href="#contact">Book a demo</a><a className="btn big" href="#software">See how it looks</a></div>
        </div>
        <Floor />
      </div>
      <div className="wrap"><ul className="ruled services">{SERVICES.map((s) => <li key={s.name}><a href={`#${s.to}`}><Icon name={s.icon} size={22} /><b>{s.name}</b><span>{s.text}</span></a></li>)}</ul></div>
    </section>
  );
}

const Head = ({ title, text, children }: { title: string; text?: string; children?: React.ReactNode }) => <div className="head"><div><h2>{title}</h2>{text && <p>{text}</p>}</div>{children}</div>;
const Dots = () => <span className="dots" aria-hidden><i /><i /><i /></span>;

function Software({ tab, show }: { tab: string; show: Show }) {
  const at = Math.max(0, PARTS.findIndex((p) => p.key === tab)), part = PARTS[at]!;
  const key = (e: React.KeyboardEvent) => { const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0; if (!d) return; e.preventDefault(); const n = PARTS[(at + d + PARTS.length) % PARTS.length]!.key; show(n); document.getElementById(`tab-${n}`)?.focus(); };
  return (
    <section className="software pale" id="software" data-nav="software">
      <div className="wrap">
        <Head title="One software for the whole company" text="You sell one item in the shop. The stock goes down, the accounts are updated, and you see it on your phone." />
        <div className="tabs" role="tablist" aria-label="Parts of the software" onKeyDown={key}>
          {PARTS.map((p, i) => <button key={p.key} id={`tab-${p.key}`} role="tab" aria-selected={i === at} aria-controls="screen" tabIndex={i === at ? 0 : -1} onClick={() => show(p.key)}><Icon name={p.icon} />{p.name}</button>)}
        </div>
        <div id="screen" role="tabpanel" aria-labelledby={`tab-${part.key}`}>
          <div className="view">
            <div className="frame"><Dots />{PARTS.map((p, i) => <img key={p.key} {...erp(p.shot)} sizes="(max-width: 1240px) 94vw, 1160px" width="1440" height="900" alt={p.alt} loading="lazy" decoding="async" hidden={i !== at} />)}</div>
            {part.cards.map((c) => <img key={part.key + c.src} className={`lift at-${c.at}`} src={`cut/${c.src}.webp`} alt={c.alt} style={{ "--w": c.w } as CSSProperties} decoding="async" loading="lazy" />)}
          </div>
          <div className="ruled points" key={part.key}><p className="about">{part.text}</p>{part.points.map(([a, b]) => <div key={a}><b>{a}</b><span>{b}</span></div>)}</div>
        </div>
        <p className="note">Shapla Foods is a sample company. The numbers are not real.</p>
      </div>
    </section>
  );
}

function Apps({ show }: { show: Show }) {
  return (
    <section className="apps" id="apps" data-nav="software">
      <div className="slope" aria-hidden><div>{WALL.map((col, i) => <div key={i} className="col">{col.map((n) => <img key={n} src={`erp/${n}-1200.webp`} srcSet={`erp/${n}-640.webp 640w, erp/${n}-1200.webp 1200w`} sizes="(max-width: 900px) 70vw, 34vw" width="1440" height="900" alt="" loading="lazy" decoding="async" />)}</div>)}</div></div>
      <div className="wrap">
        <Head title="Take only what you need" text="Start with one or two. Add the others when your business grows." />
        <div className="groups">{APPS.map((g) => (
          <div className="card" key={g.group}><h3>{g.group}</h3><ul>{g.list.map(([icon, name, text, tab]) => {
            const inside = <><Icon name={icon} size={20} /><span><b>{name}</b>{text}</span></>;
            return <li key={name}>{tab ? <a href="#software" onClick={() => show(tab)}>{inside}<Icon name="right" size={14} /></a> : <div>{inside}</div>}</li>;
          })}</ul></div>
        ))}</div>
      </div>
    </section>
  );
}

function Agent() {
  const box = useRef<HTMLDivElement>(null), canvas = useRef<HTMLCanvasElement>(null), lines = useRef<HTMLOListElement>(null), ball = useRef<ReturnType<typeof voice> | null>(null), seen = useSeen(box, "-25% 0px");
  const [at, set] = useState(0), [on, setOn] = useState(true), end = at >= CALL.length, still = useRef(false);
  useEffect(() => { still.current = calm(); ball.current = voice(canvas.current!, still.current); if (still.current) { set(CALL.length); setOn(false); } }, []);
  useEffect(() => { ball.current?.play(seen); }, [seen]);
  useEffect(() => {
    lines.current?.scrollTo({ top: 9999, behavior: still.current ? "auto" : "smooth" });
    ball.current?.speaks(!end && on ? CALL[at]!.who : "quiet"); if (!seen || !on || end) return;
    const t = setTimeout(() => set(at + 1), CALL[at]!.ms); return () => clearTimeout(t);
  }, [at, on, seen, end]);
  const shown = CALL.slice(0, at + 1), full = Math.max(0, ...shown.map((l) => l.fills ?? 0)), saved = full > ORDER.length;
  return (
    <section className="agent pale" id="agents" data-nav="agents">
      <div className="wrap">
        <Head title="AI that picks up your phone" text="Your customer calls. The AI talks, looks at your stock and writes the order. If the customer wants a person, it passes the call to you." />
        <div className="duo" ref={box}>
          <div className="card call">
            <h3><Icon name="phone" />Phone call<span className={end ? "badge" : "badge blue"}>{end ? "Ended" : "Talking"}</span></h3>
            <canvas ref={canvas} aria-hidden />
            <ol className="lines" ref={lines} aria-label="Sample call">{shown.map((l, i) => <li key={i} className={l.who}>{l.who === "system" ? <Icon name="tick" size={14} /> : <span>{l.who === "agent" ? "AI" : "Customer"}</span>}{l.text}</li>)}</ol>
            <div className="foot"><button className="btn" onClick={() => { if (end) { set(0); setOn(true); } else setOn(!on); }}><Icon name={on && !end ? "pause" : "play"} size={16} />{end ? "Play again" : on ? "Pause" : "Play"}</button><span>A sample call, without sound</span></div>
          </div>
          <div className="card order">
            <h3><Icon name="receipt" />Sales order<span className={saved ? "badge green" : "badge"}>{saved ? "Saved" : "Writing"}</span></h3>
            <dl>{ORDER.map(([k, v], i) => <div key={k}><dt>{k}</dt><dd className={i < full ? "in" : ""}>{i < full ? v : ""}</dd></div>)}</dl>
            <p className="foot">Nobody typed this. The AI wrote it during the call.</p>
          </div>
        </div>
        <div className="card table" role="table" aria-label="Work that AI can do for you">
          <div role="row" className="th"><span role="columnheader">More work AI can do for you</span><span role="columnheader">What it does</span><span role="columnheader">What you do</span></div>
          {HELPERS.map((h) => <div role="row" key={h.job}><b role="cell"><Icon name={h.icon} size={20} />{h.job}</b><span role="cell">{h.does}</span><em role="cell">{h.you}</em></div>)}
        </div>
      </div>
    </section>
  );
}

function Phones() {
  return (
    <section className="phones" data-nav="software">
      <div className="wrap">
        <div className="words">
          <h2>Your business on your phone</h2>
          <p>Big buttons and simple pages, made for one hand.</p>
          <ul>{["See today's sales from home", "Say yes or no to a leave request", "Sell from the phone at a fair or a market", "Call a customer with one tap"].map((x) => <li key={x}><Icon name="tick" size={16} weight="bold" />{x}</li>)}</ul>
        </div>
        <div className="three">{([["opp", "Sales on a phone"], ["own", "Dashboard on a phone"], ["pos", "Shop counter on a phone"]] as const).map(([n, alt]) => <img key={n} src={`phone/${n}-840.webp`} srcSet={`phone/${n}-420.webp 420w, phone/${n}-840.webp 840w`} sizes="(max-width: 900px) 44vw, 250px" width="420" height="909" alt={alt} loading="lazy" decoding="async" />)}</div>
      </div>
    </section>
  );
}

function Sites() {
  return (
    <section className="sites" id="websites" data-nav="websites">
      <div className="wrap">
        <Head title="Websites we made" text="All of them are online now. Click one to open it." />
        <div className="shelf">
          {SITES.map((s) => (
            <a key={s.key} href={s.url} target="_blank" rel="noreferrer" className="card site">
              <div className="pan"><img src={`sites/${s.key}-1080.webp`} srcSet={`sites/${s.key}-640.webp 640w, sites/${s.key}-1080.webp 1080w`} sizes="(max-width: 900px) 92vw, 380px" alt={`Home page of ${s.name}`} loading="lazy" decoding="async" /><img className="mob" src={`sites/${s.key}-m.webp`} width="420" height="909" alt="" loading="lazy" decoding="async" /></div>
              <div className="foot"><span><b>{s.name}</b>{s.text}</span><Icon name="out" size={18} /></div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

function Clients() {
  return (
    <section className="clients pale" id="clients" data-nav="clients">
      <div className="wrap">
        <Head title="Companies that work with us" text="We started in 2015. These are some of the companies we made software for." />
        <ul>{CLIENTS.map((c) => <li key={c.name}><span className="pic"><img src={`clients/${c.logo}.webp`} alt="" className={c.tall ? "tall" : ""} loading="lazy" decoding="async" /></span><b>{c.name}</b><span>{c.work}{c.place && `, ${c.place}`}</span></li>)}</ul>
      </div>
    </section>
  );
}

function Steps() {
  return <section className="steps"><div className="wrap"><Head title="How we work with you" text="Four simple steps. We do the hard part." /><ol className="ruled">{STEPS.map((s, i) => <li key={s.name}><i>{i + 1}</i><b>{s.name}</b><span>{s.text}</span></li>)}</ol></div></section>;
}

const letters = (n: string) => { const w = n.replace(/^Md\. /, "").replace(/ FCA$/, "").split(" "); return (w[0]![0]! + (w.length > 1 ? w[w.length - 1]![0]! : "")).toUpperCase(); };
const Person = ({ name, role }: { name: string; role: string }) => <li><i className="face" aria-hidden>{letters(name)}</i><span><b>{name}</b>{role}</span></li>;
function Company() {
  return (
    <section className="company pale" id="company" data-nav="company">
      <div className="wrap">
        <Head title="The people behind EzyDream" text="We are a team in Mirpur, Dhaka. We work for companies in Bangladesh and in other countries." />
        <div className="groups">
          <div className="card"><h3>Leaders</h3><ul>{LEADERS.map((p) => <Person key={p.name} {...p} />)}</ul></div>
          {TEAM.map((t) => <div className="card" key={t.group}><h3>{t.group}</h3><ul>{t.people.map(([name, role]) => <Person key={name} name={name!} role={role!} />)}</ul></div>)}
        </div>
      </div>
    </section>
  );
}

function Questions() {
  return <section className="questions"><div className="wrap"><Head title="Questions people ask" /><div className="card">{QUESTIONS.map((q) => <details key={q.q}><summary>{q.q}<Icon name="down" size={16} /></summary><p>{q.a}</p></details>)}</div></div></section>;
}

function Contact() {
  const form = useRef<HTMLFormElement>(null);
  const text = () => { const f = new FormData(form.current!), v = (k: string) => String(f.get(k) ?? "").trim(); return [`Hello EzyDream, I am ${v("name")}${v("company") && ` from ${v("company")}`}.`, `I need: ${v("need")}.`, v("more"), v("phone") && `My phone number: ${v("phone")}`].filter(Boolean).join("\n"); };
  const send = (e: FormEvent) => { e.preventDefault(); open(chat(text()), "_blank", "noopener"); };
  const mail = () => { if (form.current!.reportValidity()) location.href = `mailto:${CONTACT.mail}?subject=${encodeURIComponent("I want to see a demo")}&body=${encodeURIComponent(text())}`; };
  return (
    <section className="contact pale" id="contact" data-nav="contact">
      <div className="wrap">
        <Head title="Talk to us" text="Tell us about your business. We will show you the software with your own products in it." />
        <div className="duo">
          <form className="card" ref={form} onSubmit={send}>
            <h3>Book a demo</h3>
            <div className="fields">
              <label>Your name<input name="name" required autoComplete="name" /></label>
              <label>Phone number<input name="phone" type="tel" inputMode="tel" autoComplete="tel" /></label>
              <label>Company name<input name="company" autoComplete="organization" /></label>
              <label>What do you need?<select name="need" defaultValue="ERP software">{["ERP software", "Shop counter (POS)", "Accounts and VAT", "Staff and salary", "AI that answers calls", "Other AI work", "Website or online shop", "Custom software"].map((o) => <option key={o}>{o}</option>)}</select></label>
              <label className="wide">About your business<textarea name="more" rows={4} placeholder="Example: I have three shops and a small factory. Now we use Excel." /></label>
            </div>
            <div className="foot"><button className="btn main" type="submit"><Icon name="whatsapp" size={18} />Send on WhatsApp</button><button className="btn" type="button" onClick={mail}><Icon name="mail" />Send by email</button><span>WhatsApp or email will open with your message. Then press send.</span></div>
          </form>
          <div className="card reach">
            <h3>Call or visit</h3>
            <ul>
              {CONTACT.phones.map((p) => <li key={p}><Icon name="phone" size={20} /><a href={tel(p)}>{p}</a></li>)}
              <li><Icon name="whatsapp" size={20} /><a href={chat()} target="_blank" rel="noreferrer">WhatsApp</a></li>
              <li><Icon name="mail" size={20} /><a href={`mailto:${CONTACT.mail}`}>{CONTACT.mail}</a></li>
              <li><Icon name="pin" size={20} /><address>{CONTACT.street}<br />{CONTACT.area}<br /><a href={CONTACT.map} target="_blank" rel="noreferrer">Open the map</a></address></li>
              <li><Icon name="clock" size={20} /><dl>{CONTACT.hours.map(([d, h]) => <div key={d}><dt>{d}</dt><dd>{h}</dd></div>)}</dl></li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer({ show }: { show: Show }) {
  return (
    <footer className="end">
      <div className="wrap">
        <div className="ask">
          <div><h2>See it with your own products</h2><p>Call us. We will show you everything, and you ask what you want.</p></div>
          <div className="row"><a className="btn big" href="#contact">Book a demo</a><a className="btn big clear" href={tel(CONTACT.phones[0])}><Icon name="phone" />{CONTACT.phones[0]}</a></div>
        </div>
        <div className="columns">
          <div className="who"><Logo /><p>Easy software, AI and websites for your business.</p><ul><li><Icon name="pin" /><address>{CONTACT.street}<br />{CONTACT.area}</address></li>{CONTACT.hours.map(([d, h]) => <li key={d}><Icon name="clock" />{d}, {h}</li>)}</ul></div>
          <nav aria-label="Software"><h3>Software</h3>{PARTS.map((p) => <a key={p.key} href="#software" onClick={() => show(p.key)}>{p.name}</a>)}<a href="#apps">All parts</a></nav>
          <nav aria-label="Company"><h3>EzyDream</h3>{LINKS.slice(1).map(([id, name]) => <a key={id} href={`#${id}`}>{name}</a>)}<a href="#contact">Contact</a></nav>
          <nav aria-label="Contact" className="talk"><h3>Talk to us</h3>{CONTACT.phones.map((p) => <a key={p} href={tel(p)}><Icon name="phone" />{p}</a>)}<a href={chat()} target="_blank" rel="noreferrer"><Icon name="whatsapp" />WhatsApp</a><a href={`mailto:${CONTACT.mail}`}><Icon name="mail" />{CONTACT.mail}</a><a href={`mailto:${CONTACT.support}`}><Icon name="lifebuoy" />{CONTACT.support}</a></nav>
        </div>
        <div className="last"><span>© {new Date().getFullYear()} EzyDream Limited, Dhaka</span><a className="btn" href="#start">Back to top<Icon name="up" size={14} /></a></div>
      </div>
    </footer>
  );
}

export function App() {
  const [tab, setTab] = useState("owner"), show: Show = (t) => t && setTab(t);
  return <><a className="skip" href="#software">Skip to the content</a><Header show={show} /><main><Hero /><Software tab={tab} show={show} /><Apps show={show} /><Agent /><Phones /><Clients /><Sites /><Company /><Steps /><Contact /><Questions /></main><Footer show={show} /></>;
}
