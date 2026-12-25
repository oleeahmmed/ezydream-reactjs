import { useEffect, useRef, useState, type CSSProperties, type FormEvent, type PointerEvent, type RefObject } from "react";
import { EnvelopeSimpleIcon } from "@phosphor-icons/react/EnvelopeSimple";
import { ListIcon } from "@phosphor-icons/react/List";
import { PauseIcon } from "@phosphor-icons/react/Pause";
import { PhoneIcon } from "@phosphor-icons/react/Phone";
import { PlayIcon } from "@phosphor-icons/react/Play";
import { WhatsappLogoIcon } from "@phosphor-icons/react/WhatsappLogo";
import { XIcon } from "@phosphor-icons/react/X";
import { APPS, CALL, CLIENTS, CONTACT, HELPERS, LEADERS, LOOKS, PARTS, QUESTIONS, SITES, STEPS, TEAM, WALL } from "./content";
import type { Scene } from "./scene";
import { voice } from "./voice";

const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
const erp = (n: string) => ({ src: `erp/${n}-1200.webp`, srcSet: `erp/${n}-640.webp 640w, erp/${n}-1200.webp 1200w, erp/${n}-2400.webp 2400w` });
const chat = (text?: string) => `https://wa.me/${CONTACT.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
const tel = (n: string) => `tel:${n.replace(/[^+\d]/g, "")}`;

/** Tells whether something is on the screen, so that moving things rest when nobody sees them. */
function useSeen<E extends Element>(ref: RefObject<E | null>, margin = "0px") {
  const [seen, set] = useState(false);
  useEffect(() => { const o = new IntersectionObserver(([e]) => set(e!.isIntersecting), { rootMargin: margin }); o.observe(ref.current!); return () => o.disconnect(); }, [ref, margin]);
  return seen;
}

const LINKS = [["software", "Software"], ["agents", "AI agents"], ["websites", "Websites"], ["clients", "Clients"], ["company", "Company"]] as const;
function Header() {
  const [open, set] = useState(false);
  useEffect(() => { if (!open) return; const k = (e: KeyboardEvent) => e.key === "Escape" && set(false); addEventListener("keydown", k); document.body.style.overflow = "hidden"; return () => { removeEventListener("keydown", k); document.body.style.overflow = ""; }; }, [open]);
  return (
    <header className={open ? "top open" : "top"}>
      <a className="logo" href="#start" aria-label="EzyDream Limited, to the top" onClick={() => set(false)}><img src="mark.webp" alt="" width="192" height="127" /><img src="word.webp" alt="EzyDream Limited" width="420" height="104" /></a>
      <nav id="menu" aria-label="Main">{LINKS.map(([id, name]) => <a key={id} href={`#${id}`} onClick={() => set(false)}>{name}</a>)}</nav>
      <a className="btn small" href="#contact" onClick={() => set(false)}>Book a demo</a>
      <button className="burger" aria-label={open ? "Close the menu" : "Open the menu"} aria-expanded={open} aria-controls="menu" onClick={() => set(!open)}>{open ? <XIcon size={24} /> : <ListIcon size={24} />}</button>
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
      <Floor />
      <div className="wrap">
        <h1>One system that runs your whole business</h1>
        <p>We build ERP, point of sale, accounting and HR software, and AI agents that answer your calls.</p>
        <div className="row"><a className="btn" href="#contact">Book a demo</a><a className="btn quiet" href="#software">See the software</a></div>
      </div>
    </section>
  );
}

/** Leans a little towards the mouse. */
const lean = (e: PointerEvent<HTMLElement>) => { if (e.pointerType !== "mouse") return; const r = e.currentTarget.getBoundingClientRect(); e.currentTarget.style.setProperty("--x", String((e.clientX - r.left) / r.width - 0.5)); e.currentTarget.style.setProperty("--y", String((e.clientY - r.top) / r.height - 0.5)); };
const rest = (e: PointerEvent<HTMLElement>) => { e.currentTarget.style.setProperty("--x", "0"); e.currentTarget.style.setProperty("--y", "0"); };
const Dots = () => <span className="dots" aria-hidden><i /><i /><i /></span>;

function Software() {
  const [at, set] = useState(0), part = PARTS[at]!;
  const key = (e: React.KeyboardEvent) => { const d = e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : e.key === "ArrowUp" || e.key === "ArrowLeft" ? -1 : 0; if (!d) return; e.preventDefault(); const n = (at + d + PARTS.length) % PARTS.length; set(n); document.getElementById(`tab-${PARTS[n]!.key}`)?.focus(); };
  return (
    <section className="software" id="software">
      <div className="wrap head"><h2>Every department works from the same numbers</h2><p>A sale at the counter lowers the stock, goes into the books and shows on the owner's phone. Nobody types it twice.</p></div>
      <div className="stage">
        <div className="tabs" role="tablist" aria-label="Parts of the software" onKeyDown={key}>
          {PARTS.map((p, i) => (
            <button key={p.key} id={`tab-${p.key}`} role="tab" aria-selected={i === at} aria-controls="screen" tabIndex={i === at ? 0 : -1} onClick={() => set(i)}><b>{p.name}</b></button>
          ))}
        </div>
        <div className="view" id="screen" role="tabpanel" aria-labelledby={`tab-${part.key}`} onPointerMove={lean} onPointerLeave={rest}>
          <p className="about" key={part.key}>{part.text}</p>
          <div className="lean">
            <div className="frame"><Dots />{PARTS.map((p, i) => <img key={p.key} {...erp(p.shot)} sizes="(max-width: 900px) 96vw, 62vw" width="1440" height="900" alt={p.alt} loading="lazy" decoding="async" hidden={i !== at} />)}</div>
            {part.cards.map((c) => <img key={part.key + c.src} className={`card at-${c.at}`} src={`cut/${c.src}.webp`} alt={c.alt} style={{ "--w": c.w } as CSSProperties} decoding="async" loading="lazy" />)}
          </div>
        </div>
      </div>
      <p className="wrap note">The screens show a sample company, Shapla Foods, with made-up figures.</p>
    </section>
  );
}

function Wall() {
  return (
    <section className="wall" aria-labelledby="wall-h">
      <div className="slope" aria-hidden>{WALL.map((col, i) => <div key={i} className="col">{col.map((n) => <img key={n} src={`erp/${n}-1200.webp`} srcSet={`erp/${n}-640.webp 640w, erp/${n}-1200.webp 1200w`} sizes="(max-width: 900px) 70vw, 40vw" width="1440" height="900" alt="" loading="lazy" decoding="async" />)}</div>)}</div>
      <div className="wrap"><h2 id="wall-h">Take the parts you need. Add the rest later.</h2><ul className="apps">{APPS.map((a) => <li key={a}>{a}</li>)}</ul></div>
    </section>
  );
}

function Agent() {
  const box = useRef<HTMLDivElement>(null), canvas = useRef<HTMLCanvasElement>(null), ball = useRef<ReturnType<typeof voice> | null>(null), seen = useSeen(box, "-25% 0px");
  const [at, set] = useState(0), [on, setOn] = useState(true), end = at >= CALL.length, still = useRef(false);
  useEffect(() => { still.current = calm(); ball.current = voice(canvas.current!, still.current); if (still.current) { set(CALL.length); setOn(false); } }, []);
  useEffect(() => { ball.current?.play(seen); }, [seen]);
  useEffect(() => {
    ball.current?.speaks(!end && on ? CALL[at]!.who : "quiet"); if (!seen || !on || end) return;
    const t = setTimeout(() => set(at + 1), CALL[at]!.ms); return () => clearTimeout(t);
  }, [at, on, seen, end]);
  const shown = CALL.slice(0, at + 1);
  return (
    <section className="agent" id="agents">
      <div className="wrap">
        <div className="say">
          <h2>An agent that picks up every call</h2>
          <p>Our voice agent talks with your customer, looks at your stock and writes the order into the ERP. When someone asks for a person, it hands the call over.</p>
          <dl>
            <div><dt>Your own number</dt><dd>Customers call the number they already know.</dd></div>
            <div><dt>Your prices and rules</dt><dd>It says what you allow it to say.</dd></div>
            <div><dt>Every call on paper</dt><dd>Read what was said and what was ordered.</dd></div>
          </dl>
        </div>
        <div className="call" ref={box}>
          <canvas ref={canvas} aria-hidden />
          <ol className="lines" aria-label="Sample call">{shown.map((l, i) => <li key={i} className={l.who}>{l.who !== "system" && <span>{l.who === "agent" ? "Agent" : "Customer"}</span>}{l.text}</li>)}</ol>
          <div className="bar"><button onClick={() => { if (end) { set(0); setOn(true); } else setOn(!on); }}>{on && !end ? <PauseIcon size={18} weight="fill" /> : <PlayIcon size={18} weight="fill" />}{end ? "Play again" : on ? "Pause" : "Play"}</button><span>Sample call, without sound</span></div>
        </div>
      </div>
    </section>
  );
}

function Helpers() {
  return (
    <section className="helpers wrap">
      <h2>AI for the work that eats your day</h2>
      <div className="table" role="table" aria-label="Jobs that an agent takes over">
        <div role="row" className="th"><span role="columnheader">The job</span><span role="columnheader">What the agent does</span><span role="columnheader">What is left for you</span></div>
        {HELPERS.map((h) => <div role="row" key={h.job}><b role="cell">{h.job}</b><span role="cell">{h.does}</span><em role="cell">{h.you}</em></div>)}
      </div>
    </section>
  );
}

function Phones() {
  return (
    <section className="phones">
      <div className="wrap">
        <div><h2>The phone has its own screens</h2><p>Not the desktop page made small. Big buttons, one thumb, and the same data a second later. Approve leave from the road, or sell from a stall.</p></div>
        <div className="fan">{([["opp", "Sales opportunities on a phone"], ["own", "Owner dashboard on a phone"], ["pos", "Sales counter on a phone"]] as const).map(([n, alt]) => <img key={n} src={`phone/${n}-840.webp`} srcSet={`phone/${n}-420.webp 420w, phone/${n}-840.webp 840w`} sizes="(max-width: 900px) 44vw, 300px" width="420" height="909" alt={alt} loading="lazy" decoding="async" />)}</div>
      </div>
    </section>
  );
}

function Looks() {
  const [at, set] = useState(1);
  return (
    <section className="looks wrap" style={{ "--c": LOOKS[at]!.color } as CSSProperties}>
      <div className="head"><h2>Your colours, your logo</h2><div className="swatches" role="group" aria-label="Colour of the software">{LOOKS.map((l, i) => <button key={l.key} aria-pressed={i === at} onClick={() => set(i)}><i style={{ background: l.color }} />{l.name}</button>)}</div></div>
      <div className="frame"><Dots />{LOOKS.map((l, i) => <img key={l.key} {...erp(l.key)} sizes="(max-width: 1240px) 94vw, 1200px" width="1440" height="900" alt={`Owner dashboard in ${l.name.toLowerCase()}`} loading="lazy" decoding="async" hidden={i !== at} />)}</div>
    </section>
  );
}

function Sites() {
  return (
    <section className="sites" id="websites">
      <div className="wrap head"><h2>Websites and online shops</h2><p>Some that we built and that are online today.</p></div>
      <div className="shelf wrap">
        {SITES.map((s) => (
          <a key={s.key} href={s.url} target="_blank" rel="noreferrer" className={`site ${s.key}`}>
            <div className="frame"><Dots /><div className="pan"><img src={`sites/${s.key}-1080.webp`} srcSet={`sites/${s.key}-640.webp 640w, sites/${s.key}-1080.webp 1080w`} sizes="(max-width: 900px) 92vw, 45vw" alt={`Home page of ${s.name}`} loading="lazy" decoding="async" /></div></div>
            <img className="mob" src={`sites/${s.key}-m.webp`} width="420" height="909" alt={`${s.name} on a phone`} loading="lazy" decoding="async" />
            <h3>{s.name}</h3><p>{s.text}</p>
          </a>
        ))}
      </div>
    </section>
  );
}

function Clients() {
  return (
    <section className="clients wrap" id="clients">
      <h2>Who we have built for since 2015</h2>
      <ul>{CLIENTS.map((c) => <li key={c.name}><span className="pic"><img src={`clients/${c.logo}.webp`} alt="" className={c.tall ? "tall" : ""} loading="lazy" decoding="async" /></span><b>{c.name}</b><span>{c.work}{c.year && `, ${c.year}`}</span></li>)}</ul>
    </section>
  );
}

function Steps() {
  return <section className="steps wrap"><h2>From the first visit to daily use</h2><ol>{STEPS.map((s) => <li key={s.name}><h3>{s.name}</h3><p>{s.text}</p></li>)}</ol></section>;
}

function Company() {
  return (
    <section className="company" id="company">
      <div className="wrap">
        <h2>The people you will talk to</h2>
        <p className="lead">EzyDream started in 2015. We work from Mirpur, Dhaka, for companies in Bangladesh and abroad.</p>
        <ul className="leaders">{LEADERS.map((p) => <li key={p.name}><b>{p.name}</b><span>{p.role}</span></li>)}</ul>
        <div className="teams">{TEAM.map((t) => <div key={t.group}><h3>{t.group}</h3><ul>{t.people.map(([n, r]) => <li key={n}><b>{n}</b><span>{r}</span></li>)}</ul></div>)}</div>
      </div>
    </section>
  );
}

function Questions() {
  return <section className="questions wrap"><h2>Before you ask</h2><div>{QUESTIONS.map((q) => <details key={q.q}><summary>{q.q}</summary><p>{q.a}</p></details>)}</div></section>;
}

function Contact() {
  const form = useRef<HTMLFormElement>(null);
  const text = () => { const f = new FormData(form.current!), v = (k: string) => String(f.get(k) ?? "").trim(); return [`Hello EzyDream, I am ${v("name")}${v("company") && ` from ${v("company")}`}.`, `I am interested in: ${v("need")}.`, v("more"), v("phone") && `My phone number: ${v("phone")}`].filter(Boolean).join("\n"); };
  const send = (e: FormEvent) => { e.preventDefault(); open(chat(text()), "_blank", "noopener"); };
  const mail = () => { if (form.current!.reportValidity()) location.href = `mailto:${CONTACT.mail}?subject=${encodeURIComponent("Demo of the software")}&body=${encodeURIComponent(text())}`; };
  return (
    <section className="contact" id="contact">
      <div className="wrap">
        <div className="where">
          <h2>Tell us how your business runs</h2>
          <ul className="lines2">{CONTACT.phones.map((p) => <li key={p}><PhoneIcon size={22} /><a href={tel(p)}>{p}</a></li>)}<li><WhatsappLogoIcon size={22} /><a href={chat()} target="_blank" rel="noreferrer">WhatsApp</a></li><li><EnvelopeSimpleIcon size={22} /><a href={`mailto:${CONTACT.mail}`}>{CONTACT.mail}</a></li></ul>
          <address>{CONTACT.street}<br />{CONTACT.area}<br /><a href={CONTACT.map} target="_blank" rel="noreferrer">Open in Google Maps</a></address>
          <dl>{CONTACT.hours.map(([d, h]) => <div key={d}><dt>{d}</dt><dd>{h}</dd></div>)}</dl>
        </div>
        <form ref={form} onSubmit={send}>
          <label>Your name<input name="name" required autoComplete="name" /></label>
          <label>Company<input name="company" autoComplete="organization" /></label>
          <label>Phone<input name="phone" type="tel" inputMode="tel" autoComplete="tel" /></label>
          <label>What do you need?<select name="need" defaultValue="ERP for the whole company">{["ERP for the whole company", "Point of sale", "Accounting and VAT", "HR and payroll", "AI voice agent", "Another AI agent", "Website or online shop", "Custom software"].map((o) => <option key={o}>{o}</option>)}</select></label>
          <label className="wide">Something about your business<textarea name="more" rows={4} placeholder="For example: three shops and a small factory, now on Excel" /></label>
          <div className="wide row"><button className="btn ink" type="submit"><WhatsappLogoIcon size={20} weight="fill" />Send on WhatsApp</button><button className="btn line" type="button" onClick={mail}>Send by email</button></div>
          <p className="wide small-print">This opens WhatsApp or your email program with your message. You press send there.</p>
        </form>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="foot wrap">
      <div><a className="logo" href="#start"><img src="mark.webp" alt="" width="192" height="127" loading="lazy" /><img src="word.webp" alt="EzyDream Limited" width="420" height="104" loading="lazy" /></a><p>Your demand is our satisfaction.</p></div>
      <nav aria-label="Pages">{LINKS.map(([id, name]) => <a key={id} href={`#${id}`}>{name}</a>)}<a href="#contact">Contact</a></nav>
      <nav aria-label="Help"><a href={`mailto:${CONTACT.support}`}>{CONTACT.support}</a><a href={tel(CONTACT.phones[0])}>{CONTACT.phones[0]}</a></nav>
      <p className="right">© {new Date().getFullYear()} EzyDream Limited</p>
    </footer>
  );
}

export function App() {
  return <><a className="skip" href="#software">Skip to the content</a><Header /><main><Hero /><Software /><Wall /><Agent /><Helpers /><Phones /><Looks /><Sites /><Clients /><Steps /><Company /><Questions /><Contact /></main><Footer /></>;
}
