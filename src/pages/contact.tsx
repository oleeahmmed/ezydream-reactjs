import { useEffect, useRef, type FormEvent } from "react";
import { BUYERS } from "../buyers";
import { CONTACT } from "../content";
import { Icon } from "../icons";
import { t, type W } from "../lang";
import { ADS, adName, adOf } from "../names";
import { Questions } from "../faq";
import { count } from "../measure";
import { chat, Head, hello, send as post, tel } from "../shared";

const OTHER: W = ["Something else", "অন্য কিছু"];
export default function Contact() {
  const form = useRef<HTMLFormElement>(null);
  // /contact?need=crm comes from the page of a system, /contact?for=shop from the page of a business.
  useEffect(() => { const q = new URLSearchParams(location.search), field = (n: string) => form.current!.elements.namedItem(n) as HTMLSelectElement, ad = adOf(q.get("need") ?? ""), b = BUYERS.find((x) => x.key === q.get("for")); if (ad) field("need").value = adName(ad); if (b) { field("business").value = t(b.name); field("need").value = adName(adOf(b.use[0]!)!); } }, []);
  const text = () => { const f = new FormData(form.current!), v = (k: string) => String(f.get(k) ?? "").trim(); return [t("Hello EzyDream.", "হ্যালো EzyDream,"), `${t("Name", "নাম")}: ${v("name")}`, `${t("Phone", "ফোন")}: ${v("phone")}`, `${t("Business", "ব্যবসা")}: ${v("business")}`, `${t("I need", "দরকার")}: ${v("need")}`, v("more")].filter(Boolean).join("\n"); };
  const send = (e: FormEvent) => { e.preventDefault(); post(text()); };
  const mail = () => { if (!form.current!.reportValidity()) return; count("form"); location.href = `mailto:${CONTACT.mail}?subject=${encodeURIComponent(t("I want to see a demo", "ডেমো দেখতে চাই"))}&body=${encodeURIComponent(text())}`; };
  return (
    <>
      <section className="contact pale">
        <div className="wrap">
          <Head big title={["Talk to us", "আমাদের সাথে কথা বলুন"]} text={["Tell us what you do. We show you the software with your own products in it.", "আপনার ব্যবসার কথা বলুন। আপনার নিজের পণ্য দিয়ে সফটওয়্যারটা দেখাব।"]} />
          <div className="ways">
            <a className="card green" href={chat(hello("contact"))} target="_blank" rel="noreferrer"><Icon name="whatsapp" size={34} /><b>WhatsApp</b><span>{t("Write to us. The first line is already there.", "মেসেজ দিন, প্রথম লাইন লেখাই আছে।")}</span></a>
            <div className="card"><Icon name="phone" size={34} /><b>{t("Call", "ফোন করুন")}</b>{CONTACT.phones.map((p, i) => <a key={p} href={tel(p)}>{p}<small>{t(i ? CONTACT.who[i]! : ["For customers", "কাস্টমারদের জন্য"])}</small></a>)}</div>
            <div className="card"><Icon name="pin" size={34} /><b>{t("Visit us", "অফিসে আসুন")}</b><address>{t(CONTACT.street)}, {t(CONTACT.area)}</address><a href={CONTACT.map} target="_blank" rel="noreferrer">{t("Open the map", "ম্যাপ খুলুন")}</a></div>
            <div className="card"><Icon name="clock" size={34} /><b>{t(CONTACT.help[1])}</b><span>{t(CONTACT.help[0])}</span>{CONTACT.hours.map(([d, h]) => <span key={d[0]}>{t(d)}<br />{t(h)}</span>)}</div>
          </div>
          <form className="card" ref={form} onSubmit={send}>
            <h3>{t("Or let us call you", "অথবা আমরাই ফোন দেব")}</h3>
            <div className="fields">
              <label>{t("Your name", "আপনার নাম")}<input name="name" required autoComplete="name" /></label>
              <label>{t("Phone number", "ফোন নম্বর")}<input name="phone" type="tel" inputMode="tel" autoComplete="tel" required /></label>
              <label>{t("Your business", "আপনার ব্যবসা")}<select name="business">{[...BUYERS.map((b) => b.name), OTHER].map((o) => <option key={o[0]}>{t(o)}</option>)}</select></label>
              <label>{t("What do you need?", "কী দরকার?")}<select name="need">{[...ADS.map(adName), t(OTHER)].map((o) => <option key={o}>{o}</option>)}</select></label>
              <label className="wide">{t("Anything else? (not needed)", "আর কিছু বলতে চান? (না লিখলেও চলবে)")}<textarea name="more" rows={3} placeholder={t("Example: I have three shops. Now we use Excel.", "যেমন: আমার তিনটা দোকান, এখন এক্সেলে হিসাব রাখি।")} /></label>
            </div>
            <div className="foot"><button className="btn big main" type="submit"><Icon name="whatsapp" size={20} weight="bold" />{t("Send on WhatsApp", "WhatsApp-এ পাঠান")}</button><button className="btn big" type="button" onClick={mail}><Icon name="mail" />{t("Send by email", "ইমেইলে পাঠান")}</button><span>{t("WhatsApp or email opens with your message. Then press send.", "WhatsApp বা ইমেইল খুলবে, লেখা তৈরি থাকবে। শুধু সেন্ড চাপুন।")}</span></div>
          </form>
        </div>
      </section>
      <Questions />
    </>
  );
}
