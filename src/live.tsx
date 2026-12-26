import { useState } from "react";
import { Icon } from "./icons";
import { t, type W } from "./lang";
import { Head } from "./shared";

/** What the owner sees on the phone: a button for each, and the real page. */
const VIEWS: { shot: string; icon: string; name: W; text: W }[] = [
  { shot: "erp", icon: "chart", name: ["Sales", "বিক্রি"], text: ["Today's sales, and how far the target is", "আজকের বিক্রি, টার্গেটের কত বাকি"] },
  { shot: "accounting", icon: "wallet", name: ["Cash", "ক্যাশ"], text: ["Cash and bank, and what you spent", "হাতে আর ব্যাংকে কত, খরচ কত"] },
  { shot: "inventory", icon: "package", name: ["Stock", "স্টক"], text: ["How much is left of each product", "কোন মাল কতটুকু আছে"] },
  { shot: "build", icon: "clipboard", name: ["Dues", "বাকি"], text: ["Who owes you, and how much", "কার কাছে কত টাকা পাবেন"] },
  { shot: "hr", icon: "fingerprint", name: ["Attendance", "স্টাফ হাজিরা"], text: ["Who came, who did not", "কে এসেছে, কে আসেনি"] },
  { shot: "report", icon: "receipt", name: ["Reports", "রিপোর্ট"], text: ["Profit, loss and all the other reports", "লাভ-ক্ষতি আর বাকি সব রিপোর্ট"] },
];
export function Live() {
  const [at, set] = useState(0), v = VIEWS[at]!;
  return (
    <section className="live pale"><div className="wrap">
      <div>
        <Head title={["Where you are, your business is there too", "আপনি যেখানেই থাকুন, ব্যবসা থাকবে হাতের মুঠোয়"]} text={["Live on your phone, from every shop. Tap one and look at the real page.", "সব দোকানের খবর, ফোনেই লাইভ। যেকোনো একটায় চাপুন, আসল পাতাটা দেখুন।"]} />
        <div className="views">{VIEWS.map((x, i) => <button key={x.shot} aria-pressed={i === at} onClick={() => set(i)}><Icon name={x.icon} size={24} /><span><b>{t(x.name)}</b><small>{t(x.text)}</small></span></button>)}</div>
      </div>
      <div className="hand"><img key={v.shot} src={`/sys/${v.shot}-m-840.webp`} srcSet={`/sys/${v.shot}-m-420.webp 420w, /sys/${v.shot}-m-840.webp 840w`} sizes="(max-width: 760px) 62vw, 290px" width="840" height="1818" alt={`${t(v.name)}: ${t(v.text)}`} loading="lazy" decoding="async" /></div>
    </div></section>
  );
}
