import { useEffect, useRef, useState, type ReactNode } from "react";
import { CONTACT } from "./content";
import { Icon } from "./icons";
import { nameOf, NAMES } from "./names";
import { chat, tel } from "./shared";

const Logo = () => <a className="logo" href="/" aria-label="EzyDream Limited, first page"><img src="/mark.webp" alt="" width="192" height="127" /><span>EzyDream<small> Limited</small></span></a>;
const LINKS = [["demo", "Live demo", "monitor"], ["ai-agents", "AI agents", "headset"], ["websites", "Websites", "globe"], ["clients", "Clients", "handshake"], ["about", "About us", "buildings"]] as const;

function Header({ at, open, set }: { at: string; open: boolean; set: (v: boolean) => void }) {
  const [drop, setDrop] = useState(false), box = useRef<HTMLDivElement>(null), here = (k: string) => (k === at ? { className: "on", "aria-current": "page" as const } : {});
  useEffect(() => {
    if (!open && !drop) return;
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") { set(false); setDrop(false); } }, out = (e: PointerEvent) => { if (!box.current?.contains(e.target as Node)) setDrop(false); };
    addEventListener("keydown", key); addEventListener("pointerdown", out); if (open) document.body.style.overflow = "hidden";
    return () => { removeEventListener("keydown", key); removeEventListener("pointerdown", out); document.body.style.overflow = ""; };
  }, [open, drop, set]);
  return (
    <header className={open ? "top open" : "top"}>
      <div className="wrap">
        <Logo />
        <nav className="bar" aria-label="Main">
          <div ref={box}>
            <button className={at === "software" || nameOf(at) ? "on" : ""} aria-expanded={drop} aria-controls="drop" onClick={() => setDrop(!drop)}>Software<Icon name="down" size={12} weight="bold" /></button>
            <div className="drop" id="drop" hidden={!drop}>
              <div className="cols">{NAMES.map((s) => <a key={s.key} href={`/${s.key}`} aria-current={s.key === at ? "page" : undefined}><Icon name={s.icon} size={20} /><span><b>{s.name}</b>{s.line}</span></a>)}</div>
              <p><span>Each one has a live demo. You need no account.</span><a href="/software">See all software<Icon name="right" size={14} /></a></p>
            </div>
          </div>
          {LINKS.map(([k, name]) => <a key={k} href={`/${k}`} {...here(k)}>{name}</a>)}
        </nav>
        <a className="call-us" href={tel(CONTACT.phones[0])}><Icon name="phone" size={16} />{CONTACT.phones[0]}</a>
        <a className="btn main" href="/contact">Book a demo</a>
        <button className="burger" aria-label={open ? "Close the menu" : "Open the menu"} aria-expanded={open} aria-controls="menu" onClick={() => set(!open)}><Icon name={open ? "x" : "list"} size={22} /></button>
      </div>
      <nav id="menu" className="sheet" aria-label="Menu" hidden={!open}>
        <div className="rows two">{NAMES.map((s) => <a key={s.key} href={`/${s.key}`}><Icon name={s.icon} size={20} />{s.name}</a>)}</div>
        <div className="rows">{[...LINKS, ["contact", "Contact", "phone"] as const].map(([k, name, icon]) => <a key={k} href={`/${k}`}><Icon name={icon} size={20} />{name}<Icon name="right" size={16} /></a>)}</div>
        <p><a href="/terms">Terms and conditions</a><a href="/privacy">Privacy</a></p>
      </nav>
    </header>
  );
}

/** The bar at the bottom of a phone, as in an app. */
const Tabs = ({ at, open, set }: { at: string; open: boolean; set: (v: boolean) => void }) => (
  <nav className="tabbar" aria-label="Shortcuts">
    {([["", "Home", "home"], ["software", "Software", "stack"], ["demo", "Demo", "monitor"]] as const).map(([k, name, icon]) => <a key={k} href={`/${k}`} aria-current={!open && (k === at || (k === "software" && !!nameOf(at))) ? "page" : undefined}><Icon name={icon} size={23} />{name}</a>)}
    <a href={chat()} target="_blank" rel="noreferrer"><Icon name="whatsapp" size={23} />WhatsApp</a>
    <button aria-expanded={open} aria-controls="menu" onClick={() => set(!open)}><Icon name={open ? "x" : "list"} size={23} />Menu</button>
  </nav>
);

function Footer({ at }: { at: string }) {
  const s = nameOf(at), plain = ["contact", "terms", "privacy"].includes(at);
  return (
    <footer className={plain ? "end plain" : "end"}>
      <div className="wrap">
        {!plain && <div className="ask">
          <div><h2>{s ? `See ${s.name} with your own products` : "See it with your own products"}</h2><p>Call us. We will show you everything, and you ask what you want.</p></div>
          <div className="row"><a className="btn big" href={s ? `/contact?need=${at}` : "/contact"}>Book a demo</a><a className="btn big clear" href={tel(CONTACT.phones[0])}><Icon name="phone" />{CONTACT.phones[0]}</a></div>
        </div>}
        <div className="columns">
          <div className="who"><Logo /><p>Easy software, AI and websites for your business.</p><ul><li><Icon name="pin" /><address>{CONTACT.street}<br />{CONTACT.area}</address></li>{CONTACT.hours.map(([d, h]) => <li key={d}><Icon name="clock" />{d}, {h}</li>)}</ul></div>
          <nav aria-label="Software" className="far"><h3>Software</h3><div>{NAMES.map((n) => <a key={n.key} href={`/${n.key}`}>{n.name}</a>)}</div></nav>
          <nav aria-label="Company" className="far"><h3>EzyDream</h3>{LINKS.map(([k, name]) => <a key={k} href={`/${k}`}>{name}</a>)}<a href="/contact">Contact</a></nav>
          <nav aria-label="Contact" className="talk"><h3>Talk to us</h3>{CONTACT.phones.map((p) => <a key={p} href={tel(p)}><Icon name="phone" />{p}</a>)}<a href={chat()} target="_blank" rel="noreferrer"><Icon name="whatsapp" />WhatsApp</a><a href={`mailto:${CONTACT.mail}`}><Icon name="mail" />{CONTACT.mail}</a><a href={`mailto:${CONTACT.support}`}><Icon name="lifebuoy" />{CONTACT.support}</a></nav>
        </div>
        <div className="last"><span>© {new Date().getFullYear()} EzyDream Limited, Dhaka</span><nav aria-label="Rules"><a href="/about">About us</a><a href="/terms">Terms</a><a href="/privacy">Privacy</a><a href="/contact">Contact</a></nav></div>
      </div>
    </footer>
  );
}

export function Layout({ at, children }: { at: string; children: ReactNode }) {
  const [open, set] = useState(false);
  return <><a className="skip" href="#main">Skip to the content</a><Header at={at} open={open} set={set} /><main id="main">{children}</main><Footer at={at} /><Tabs at={at} open={open} set={set} /></>;
}
