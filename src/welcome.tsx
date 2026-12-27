import { useEffect, useRef, useState } from "react";
import { CLIENTS, CONTACT } from "./content";
import { Icon } from "./icons";
import { t, to } from "./lang";
import { note } from "./measure";
import { NAMES } from "./names";
import { BIG, chat, GARMENTS, hello, tel } from "./shared";

/** Where somebody comes in without a certain product in mind. Who comes to a product, the prices or the contact page already knows what they want, and is left alone. */
const HERE = ["", "software", "demo", "clients", "about", "why", "faq"], KEEP = "welcome", WEEK = 7 * 864e5;
const BUILT = ["LSI Industries Ltd", "Karupannya Rangpur Ltd", "Artisan Ceramics Ltd", "Cherry Button Ltd"].map((n) => CLIENTS.find((c) => c.name === n)!);

/** The window that greets a visitor: a large company gets a demo from us, a small one opens the demo at once. Once a week, in the middle on a computer and from below on a phone. */
export function Welcome({ at }: { at: string }) {
  const [open, set] = useState(false), box = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    if (!HERE.includes(at)) return;
    try { if (Date.now() - Number(localStorage.getItem(KEEP) ?? 0) < WEEK) return; } catch { return; /* It could not be remembered, so it would come on every page. */ }
    let w = 0; const show = () => {
      // Not over the menu, the chat or a form somebody is busy with.
      if (document.hidden || document.querySelector("dialog[open], .top.open, .chat") || document.activeElement?.matches("input, textarea, select")) { w = window.setTimeout(show, 4000); return; }
      try { localStorage.setItem(KEEP, String(Date.now())); } catch { return; }
      set(true); note("popup_view");
    };
    w = window.setTimeout(show, innerWidth < 760 ? 3500 : 1800);
    return () => clearTimeout(w);
  }, [at]);
  useEffect(() => { if (open) { box.current?.showModal(); box.current?.focus(); } }, [open]);
  if (!open) return null;
  const close = () => box.current?.close();
  const way = (key: string, icon: string, name: string, says: string) => <a href={chat(hello(key))} target="_blank" rel="noreferrer" onClick={close}><i><Icon name={icon} size={26} /></i><span><b>{name}</b>{says}</span><em><Icon name="whatsapp" size={18} weight="bold" />{t("I want a demo", "ডেমো চাই")}</em></a>;
  return (
    <dialog className="welcome" ref={box} tabIndex={-1} aria-labelledby="welcome" onClose={() => set(false)} onClick={(e) => e.target === e.currentTarget && close()}>
      <div>
        <button className="shut" onClick={close} aria-label={t("Close", "বন্ধ করুন")}><Icon name="x" size={20} weight="bold" /></button>
        <div className="greet">
          <h2 id="welcome">{t("Do you run a garment factory or a large company?", "গার্মেন্টস বা বড় কোম্পানি চালান?")} <mark>{t("See your ERP before you pay.", "টাকা দেওয়ার আগে ERP-টা দেখে নিন")}</mark></h2>
          <p>{t("We put the ERP in ourselves, bring your old data over, and teach every department. The demo is free, with your own work in it.", "ERP আমরা নিজেরাই চালু করি, পুরোনো ডেটা তুলি, প্রতিটা বিভাগকে শিখিয়ে দিই। ডেমো ফ্রি, আপনার কাজের সাথে মিলিয়ে দেখাব।")}</p>
          <div className="ways-in">{way(GARMENTS, "shirt", t("Garments ERP", "গার্মেন্টস ERP"), t("Costing, LC, sewing, shipment", "কস্টিং, LC, সেলাই, শিপমেন্ট"))}{way(BIG, "buildings", t("ERP for companies", "বড় কোম্পানির ERP"), t("Production, stock, accounts, branches", "উৎপাদন, স্টক, হিসাব, সব শাখা"))}</div>
          <a className="dial" href={tel(CONTACT.phones[0]!)}><Icon name="phone" size={18} weight="bold" />{t("Or call", "অথবা ফোন করুন")} <b>{CONTACT.phones[0]}</b></a>
          <p className="built only-d"><span>{t("We built the ERP of", "যাদের ERP বানিয়েছি")}</span>{BUILT.map((c) => <img key={c.logo} src={`/clients/${c.logo}.webp`} alt={c.name} />)}</p>
        </div>
        <a className="small-way" href={to("demo")} onClick={close}><Icon name="play" size={20} weight="bold" /><span><b>{t("A shop, a pharmacy or a school?", "দোকান, ফার্মেসি বা স্কুল?")}</b>{t(`${NAMES.length} demos are open. Try one now, without an account.`, `${NAMES.length.toLocaleString("bn-BD")}টা ডেমো খোলা আছে। অ্যাকাউন্ট ছাড়াই এখনই চালান।`)}</span><Icon name="right" size={20} weight="bold" /></a>
      </div>
    </dialog>
  );
}
