import { useEffect, useRef, useState, type MouseEvent as ReactMouse, type PointerEvent as ReactPointer, type ReactNode } from "react";
import { Ask } from "./ask";
import { Welcome } from "./welcome";
import { BUYERS, buyerOf, pageOf } from "./buyers";
import { CONTACT, SOCIAL } from "./content";
import { Icon } from "./icons";
import { isBn, other, t, to, type W } from "./lang";
import { demoLink, LAST, nameOf, NAMES } from "./names";
import { Back, Launcher } from "./phone";
import { Proof } from "./proof";
import { ask, BIG, chat, GARMENTS, hello, tel, WhatsApp } from "./shared";

const Logo = () => <a className="logo" href={to()} aria-label={t("EzyDream, first page", "EzyDream, প্রথম পাতা")}><img src="/mark.webp" alt="" width="192" height="127" /><span>Ezy<b>Dream</b></span></a>;
const LINKS: [string, W, string][] = [["pricing", ["Price", "দাম"], "tag"], ["demo", ["Live demo", "লাইভ ডেমো"], "monitor"]];
const LARGE: W = ["ERP for companies", "বড় কোম্পানির ERP"], SEWN: W = ["Garments ERP", "গার্মেন্টস ERP"], ERPS = [[BIG, LARGE, "buildings"], [GARMENTS, SEWN, "shirt"]] as const;
/** The third menu: who we are, help and the rules. */
const MORE: [string, W, W, string][] = [["about", ["About us", "আমাদের কথা"], ["Who we are and how we work", "আমরা কারা, কীভাবে কাজ করি"], "buildings"], ["clients", ["Clients", "ক্লায়েন্ট"], ["Who works with us", "যাঁরা আমাদের সাথে আছেন"], "handshake"], ["why", ["Why us", "কেন আমরা"], ["What to check before you buy", "কেনার আগে যা যাচাই করবেন"], "shield"], ["ai-agents", ["AI agents", "AI এজেন্ট"], ["It answers your phone", "কাস্টমারের ফোন ধরবে"], "headset"], ["websites", ["Websites", "ওয়েবসাইট"], ["Sites and online shops", "ওয়েবসাইট ও অনলাইন শপ"], "globe"], ["faq", ["Questions", "প্রশ্ন ও উত্তর"], ["Price, time, training, data", "দাম, সময়, ট্রেনিং, ডেটা"], "question"], ["guides", ["Guides", "গাইড"], ["Read before you buy", "কেনার আগে পড়ুন"], "pen"], ["support", ["Support", "সাপোর্ট"], ["When something does not work", "কিছু কাজ না করলে"], "lifebuoy"], ["contact", ["Contact us", "যোগাযোগ"], ["Phone, WhatsApp, address", "ফোন, WhatsApp, ঠিকানা"], "chat"], ["terms", ["Terms and conditions", "শর্তাবলি"], ["The rules for our work", "আমাদের কাজের নিয়ম"], "clipboard"], ["refund", ["Refund and cancelling", "টাকা ফেরত ও বাতিল"], ["When you change your mind", "মত বদলালে কী হবে"], "repeat"], ["privacy", ["Privacy", "গোপনীয়তা"], ["What we know about you", "আপনার তথ্য নিয়ে নিয়ম"], "shield"]];
const Lang = ({ at }: { at: string }) => <a className="lang" href={other(at)} hrefLang={isBn() ? "en" : "bn"} lang={isBn() ? "en" : "bn"}><Icon name="globe" size={16} />{t("বাংলা", "English")}</a>;

function Header({ at, open, set }: { at: string; open: boolean; set: (v: boolean) => void }) {
  const [drop, setDrop] = useState(""), box = useRef<HTMLDivElement>(null), late = useRef(0);
  useEffect(() => {
    if (!open && !drop) return;
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") { set(false); setDrop(""); } }, out = (e: PointerEvent) => { if (!box.current?.contains(e.target as Node)) setDrop(""); };
    addEventListener("keydown", key); addEventListener("pointerdown", out); if (open) document.body.style.overflow = "hidden";
    return () => { removeEventListener("keydown", key); removeEventListener("pointerdown", out); document.body.style.overflow = ""; };
  }, [open, drop, set]);
  /** A mouse opens a menu by going there and closes it by leaving. A finger and the keyboard press the button. */
  const over = (id: string) => ({ onPointerEnter: (e: ReactPointer) => { if (e.pointerType !== "mouse") return; clearTimeout(late.current); if (!drop) late.current = window.setTimeout(() => setDrop(id), 90); else setDrop(id); }, onPointerLeave: (e: ReactPointer) => { if (e.pointerType !== "mouse") return; clearTimeout(late.current); late.current = window.setTimeout(() => setDrop(""), 220); } });
  const press = (id: string) => (e: ReactMouse) => setDrop((e.nativeEvent as globalThis.PointerEvent).pointerType === "mouse" || drop !== id ? id : "");
  const menu = (id: string, name: string, on: boolean, inside: ReactNode) => <div {...over(id)}><button className={on ? "on" : ""} aria-expanded={drop === id} aria-controls={id} onClick={press(id)}>{name}<Icon name="down" size={12} weight="bold" /></button><div className={`drop ${id}`} id={id} hidden={drop !== id}>{inside}</div></div>;
  const link = (key: string, icon: string, name: W, says: W) => <a key={key} href={to(key)} aria-current={at === key ? "page" : undefined}><i><Icon name={icon} size={19} /></i><span><b>{t(name)}</b>{t(says)}</span></a>;
  return (
    <header className={(open ? "top open" : "top") + (at ? " deep" : "")}>
      <div className="wrap" ref={box}>
        {at && <Back at={at} />}
        <Logo />
        <nav className="bar" aria-label={t("Main", "মেনু")}>
          {ERPS.map(([k, name]) => <a key={k} href={to(k)} {...(at === k ? { className: "on", "aria-current": "page" as const } : {})}>{t(name)}</a>)}
          {menu("soft", t("Software", "সফটওয়্যার"), at === "software" || !!nameOf(at), <>
            <a className="promo" href={to(BIG)}><b>{t("A large company?", "বড় কোম্পানি?")}</b><span>{t("We put the whole ERP in, department by department.", "এক এক বিভাগ করে পুরো ERP চালু করে দিই।")}</span><em>{t("See how it goes", "কীভাবে হয় দেখুন")}<Icon name="right" size={15} /></em><img src="/sys/erp-1-720.webp" alt="" width="720" height="450" loading="lazy" decoding="async" /></a>
            <div><div className="cols">{NAMES.map((s) => link(s.key, s.icon, s.name, s.line))}</div><p><span>{t("Each one has a live demo. You need no account.", "সবগুলোর লাইভ ডেমো আছে। অ্যাকাউন্ট লাগে না।")}</span><a href={to("software")}>{t("See all software", "সব সফটওয়্যার দেখুন")}<Icon name="right" size={14} /></a></p></div></>)}
          {menu("who", t("Your business", "আপনার ব্যবসা"), !!buyerOf(at), <div className="cols">{BUYERS.map((b) => link(pageOf(b), b.icon, b.name, b.says))}</div>)}
          {LINKS.map(([k, name]) => <a key={k} href={to(k)} {...(k === at ? { className: "on", "aria-current": "page" as const } : {})}>{t(name)}</a>)}
          {menu("more", t("Company", "কোম্পানি"), MORE.some(([k]) => k === at), <div className="cols">{MORE.map(([k, name, says, icon]) => link(k, icon, name, says))}</div>)}
        </nav>
        <Lang at={at} />
        <div className="call-us" {...over("call")}><button aria-expanded={drop === "call"} aria-controls="call" aria-label={t("Phone numbers", "ফোন নম্বর")} onClick={press("call")}><Icon name="phone" size={19} /></button><div className="drop call" id="call" hidden={drop !== "call"}>{CONTACT.phones.map((p, i) => <a key={p} href={tel(p)}><i><Icon name="phone" size={18} /></i><span><b>{p}</b>{t(CONTACT.who[i]!)}</span></a>)}<a href={chat(hello(at))} target="_blank" rel="noreferrer"><i><Icon name="whatsapp" size={19} /></i><span><b>WhatsApp</b>{t(CONTACT.help[1])}</span></a></div></div>
        <a className="btn main" href={to("contact")}>{t("Contact us", "যোগাযোগ")}</a>
        <button className="burger" aria-label={open ? t("Close the menu", "মেনু বন্ধ করুন") : t("Open the menu", "মেনু খুলুন")} aria-expanded={open} aria-controls="menu" onClick={() => set(!open)}><Icon name={open ? "x" : "list"} size={22} /></button>
      </div>
      <nav id="menu" className="sheet" aria-label={t("Menu", "মেনু")} hidden={!open} onClick={(e) => e.target === e.currentTarget && set(false)}>
        <div>
          <p className="grip only-m"><b>{t("Menu", "মেনু")}</b><button onClick={() => set(false)} aria-label={t("Close the menu", "মেনু বন্ধ করুন")}><Icon name="x" size={20} /></button></p>
          <h2>{t("Your business", "আপনার ব্যবসা")}</h2>
          <div className="rows two">{BUYERS.map((b) => <a key={b.key} href={to(pageOf(b))} aria-current={at === pageOf(b) ? "page" : undefined}><Icon name={b.icon} size={20} />{t(b.name)}</a>)}</div>
          <h2>{t("Software", "সফটওয়্যার")}</h2>
          <Launcher at={at} />
          <h2>EzyDream</h2>
          <div className="rows">{[...ERPS, ...LINKS, ...MORE.filter(([k]) => k !== "websites" && k !== "ai-agents").map(([k, name, , icon]) => [k, name, icon] as const)].map(([k, name, icon]) => <a key={k} href={to(k)} aria-current={at === k ? "page" : undefined}><Icon name={icon} size={20} />{t(name)}<Icon name="right" size={16} /></a>)}</div>
          <p><Lang at={at} /></p>
        </div>
      </nav>
    </header>
  );
}

/** The bar at the bottom of a phone. On the page of a product or a business it holds the next step: the demo, WhatsApp or a call. */
function Tabs({ at, open, set }: { at: string; open: boolean; set: (v: boolean) => void }) {
  const demo = nameOf(at)?.key ?? buyerOf(at)?.use[0], large = at === BIG || at === GARMENTS;
  if ((demo || large) && !open) return (
    <nav className="act" aria-label={t("Next step", "পরের ধাপ")}>
      <button onClick={() => ask()}><Icon name="chat" size={24} />{t("Ask", "প্রশ্ন")}</button>
      <a className="wa-tab" href={chat(hello(at))} target="_blank" rel="noreferrer"><Icon name="whatsapp" size={24} />WhatsApp</a>
      {demo ? <a className="btn gold" href={demoLink(demo)} target="_blank" rel="noreferrer"><Icon name="play" size={18} weight="bold" />{t("Free demo", "ফ্রি ডেমো দেখুন")}</a> : <a className="btn gold" href="#meet"><Icon name="monitor" size={18} />{t("Ask for a demo", "ডেমোর সময় নিন")}</a>}
      <button aria-expanded={open} aria-controls="menu" onClick={() => set(true)}><Icon name="list" size={24} />{t("Menu", "মেনু")}</button>
    </nav>
  );
  return (
    <nav className="tabbar" aria-label={t("Shortcuts", "শর্টকাট")}>
      {([["", t("Home", "হোম"), "home"], ["demo", t("Demo", "ডেমো"), "monitor"]] as const).map(([k, name, icon]) => <a key={k} href={to(k)} aria-current={!open && k === at ? "page" : undefined}><i><Icon name={icon} size={23} weight={!open && k === at ? "fill" : "regular"} /></i>{name}</a>)}
      <a className="wa-tab" href={chat(hello(at))} target="_blank" rel="noreferrer"><i><Icon name="whatsapp" size={24} /></i>WhatsApp</a>
      <button onClick={() => { set(false); ask(); }}><i><Icon name="chat" size={23} /></i>{t("Ask", "প্রশ্ন")}</button>
      <button aria-expanded={open} aria-controls="menu" onClick={() => set(!open)}><i><Icon name={open ? "x" : "list"} size={23} /></i>{t("Menu", "মেনু")}</button>
    </nav>
  );
}

function Footer({ at }: { at: string }) {
  const s = nameOf(at), who = buyerOf(at), bare = ["contact", "terms", "privacy", "refund", "support"].includes(at);
  return (
    <footer className={bare ? "end plain" : "end"}>
      <div className="wrap">
        {!bare && <div className="ask">
          <div><h2>{t(LAST[at] ?? ["Tell us what you need. You get just that.", "কী দরকার বলুন, ঠিক সেটাই পাবেন"])}</h2><p>{t("Write or call. We show it with your own data, and that costs nothing.", "মেসেজ দিন বা ফোন করুন। আপনার নিজের তথ্য বসিয়ে দেখাব, কোনো টাকা লাগবে না।")}</p><Proof /></div>
          <div className="row"><WhatsApp at={at} big />{CONTACT.phones.map((p, i) => <a key={p} className="btn big clear" href={tel(p)}><Icon name="phone" />{p}{i > 0 && <small>{t(CONTACT.who[i]!)}</small>}</a>)}<a className="btn big clear" href={to(`contact${s ? `?need=${at}` : who ? `?for=${who.key}` : ""}`)}>{t("Ask us to call you", "আমাদের কল করতে বলুন")}</a></div>
        </div>}
        <div className="columns">
          <div className="who"><Logo /><p>{t("ERP for large companies, and easy software, AI and websites for small ones.", "বড় কোম্পানির ERP, আর ছোট ব্যবসার জন্য সহজ সফটওয়্যার, AI ও ওয়েবসাইট।")}</p><ul><li><Icon name="lifebuoy" />{t(CONTACT.help[0])}: {t(CONTACT.help[1])}</li><li><Icon name="pin" /><address>{t(CONTACT.street)}<br />{t(CONTACT.area)}</address></li>{CONTACT.hours.map(([d, h]) => <li key={d[0]}><Icon name="clock" />{t(d)}, {t(h)}</li>)}</ul></div>
          <nav aria-label={t("Software", "সফটওয়্যার")} className="far"><h3>{t("Software", "সফটওয়্যার")}</h3><div>{NAMES.map((n) => <a key={n.key} href={to(n.key)}>{t(n.name)}</a>)}</div></nav>
          <nav aria-label={t("Company", "কোম্পানি")} className="far"><h3>EzyDream</h3>{[...ERPS, ...LINKS, ...MORE.filter(([k]) => !["terms", "refund", "privacy"].includes(k))].map(([k, name]) => <a key={k} href={to(k)}>{t(name)}</a>)}</nav>
          <nav aria-label={t("Contact", "যোগাযোগ")} className="talk"><h3>{t("Talk to us", "কথা বলুন")}</h3>{CONTACT.phones.map((p, i) => <a key={p} href={tel(p)}><Icon name="phone" />{p}{i > 0 && ` (${t(CONTACT.who[i]!)})`}</a>)}<a href={chat(hello(at))} target="_blank" rel="noreferrer"><Icon name="whatsapp" />WhatsApp</a><a href={`mailto:${CONTACT.mail}`}><Icon name="mail" />{CONTACT.mail}</a><a href={`mailto:${CONTACT.support}`}><Icon name="lifebuoy" />{CONTACT.support}</a>{SOCIAL.map((s) => <a key={s.name} href={s.url} target="_blank" rel="noreferrer"><Icon name={s.icon} />{s.name}</a>)}</nav>
        </div>
        <div className="last"><span>© {new Date().getFullYear()} EzyDream Limited, {t("Dhaka", "ঢাকা")}</span><nav aria-label={t("Rules", "নিয়ম")}><a className="only-m" href={to("about")}>{t("About us", "আমাদের কথা")}</a><a className="only-m" href={to("faq")}>{t("Questions", "প্রশ্ন ও উত্তর")}</a><a className="only-m" href={to("guides")}>{t("Guides", "গাইড")}</a>{SOCIAL.map((s) => <a key={s.name} className="only-m" href={s.url} target="_blank" rel="noreferrer">{s.name}</a>)}<a href={to("terms")}>{t("Terms and conditions", "শর্তাবলি")}</a><a href={to("refund")}>{t("Refund and cancelling", "টাকা ফেরত ও বাতিল")}</a><a href={to("privacy")}>{t("Privacy", "গোপনীয়তা")}</a><Lang at={at} /></nav></div>
      </div>
    </footer>
  );
}

export function Layout({ at, children }: { at: string; children: ReactNode }) {
  const [open, set] = useState(false);
  return <><a className="skip" href="#main">{t("Skip to the content", "মূল লেখায় যান")}</a><Header at={at} open={open} set={set} /><main id="main">{children}</main><Footer at={at} /><Ask at={at} /><Welcome at={at} /><Tabs at={at} open={open} set={set} /></>;
}

