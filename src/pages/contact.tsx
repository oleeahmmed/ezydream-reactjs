import { useEffect, useRef, type FormEvent } from "react";
import { CONTACT, QUESTIONS } from "../content";
import { Icon } from "../icons";
import { nameOf, NAMES } from "../names";
import { chat, Head, tel } from "../shared";

function Form() {
  const form = useRef<HTMLFormElement>(null);
  // /contact?need=crm comes from the page of a system.
  useEffect(() => { const n = nameOf(new URLSearchParams(location.search).get("need") ?? ""); if (n) (form.current!.elements.namedItem("need") as HTMLSelectElement).value = n.name; }, []);
  const text = () => { const f = new FormData(form.current!), v = (k: string) => String(f.get(k) ?? "").trim(); return [`Hello EzyDream, I am ${v("name")}${v("company") && ` from ${v("company")}`}.`, `I need: ${v("need")}.`, v("more"), v("phone") && `My phone number: ${v("phone")}`].filter(Boolean).join("\n"); };
  const send = (e: FormEvent) => { e.preventDefault(); open(chat(text()), "_blank", "noopener"); };
  const mail = () => { if (form.current!.reportValidity()) location.href = `mailto:${CONTACT.mail}?subject=${encodeURIComponent("I want to see a demo")}&body=${encodeURIComponent(text())}`; };
  return (
    <section className="contact pale">
      <div className="wrap">
        <Head big title="Talk to us" text="Tell us about your business. We will show you the software with your own products in it." />
        <div className="duo">
          <form className="card" ref={form} onSubmit={send}>
            <h3>Book a demo</h3>
            <div className="fields">
              <label>Your name<input name="name" required autoComplete="name" /></label>
              <label>Phone number<input name="phone" type="tel" inputMode="tel" autoComplete="tel" /></label>
              <label>Company name<input name="company" autoComplete="organization" /></label>
              <label>What do you need?<select name="need" defaultValue={"Full ERP"}>{[...NAMES.map((s) => s.name), "AI that answers calls", "Other AI work", "Website or online shop", "Custom software"].map((o) => <option key={o}>{o}</option>)}</select></label>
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

function Questions() {
  return <section className="questions"><div className="wrap"><Head title="Questions people ask" /><div className="card">{QUESTIONS.map((q) => <details key={q.q}><summary>{q.q}<Icon name="down" size={16} /></summary><p>{q.a}</p></details>)}</div></div></section>;
}

export default function Contact() { return <><Form /><Questions /></>; }
