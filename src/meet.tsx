import { useState, type FormEvent } from "react";
import { CONTACT } from "./content";
import { Icon } from "./icons";
import { t, type W } from "./lang";
import { send, tel } from "./shared";

const KINDS: { icon: string; name: W }[] = [{ icon: "shirt", name: ["Garments", "গার্মেন্টস"] }, { icon: "factory", name: ["Factory", "ফ্যাক্টরি"] }, { icon: "buildings", name: ["Group of companies", "গ্রুপ অব কোম্পানিজ"] }, { icon: "wall", name: ["Construction", "কনস্ট্রাকশন"] }, { icon: "truck", name: ["Trading or distribution", "ট্রেডিং বা ডিস্ট্রিবিউশন"] }, { icon: "question", name: ["Something else", "অন্য কিছু"] }];
const SIZES: W[] = [["Under 50", "৫০-এর কম"], ["50 to 200", "৫০ থেকে ২০০"], ["200 to 1,000", "২০০ থেকে ১০০০"], ["Over 1,000", "১০০০-এর বেশি"]];
const PLACES: W[] = [["At our office", "আমাদের অফিসে আসুন"], ["At EzyDream in Mirpur", "মিরপুরে, আপনাদের অফিসে"], ["Online", "অনলাইনে"]];
const GET: { icon: string; name: W; text: W }[] = [
  { icon: "chat", name: ["First we listen", "আগে আপনার কথা শুনব"], text: ["How the work goes now, and where it gets stuck.", "এখন কাজ কীভাবে চলে, কোথায় আটকায়।"] },
  { icon: "monitor", name: ["Then you see the ERP", "তারপর ERP চালিয়ে দেখাব"], text: ["The pages of your departments, not slides.", "স্লাইড না, আপনার বিভাগের আসল পাতা।"] },
  { icon: "pen", name: ["Then time and cost, in writing", "শেষে সময় আর খরচ, লিখে"], text: ["The demo is free, and you do not have to buy.", "ডেমো ফ্রি। দেখে ভালো না লাগলে নিতে হবে না।"] },
];

/** A large company asks for a demo. It opens WhatsApp with the answers in it, like every form on this website. */
export function Meet({ kind = 0 }: { kind?: number }) {
  const [what, setWhat] = useState(kind), [size, setSize] = useState(1), [place, setPlace] = useState(0);
  const go = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault(); const f = new FormData(e.currentTarget), v = (k: string) => String(f.get(k) ?? "").trim();
    send([t("Hello EzyDream. We want to see the ERP.", "হ্যালো EzyDream, আমরা ERP-র ডেমো দেখতে চাই।"), `${t("Company", "কোম্পানি")}: ${v("company")}`, `${t("Name", "নাম")}: ${v("name")}`, `${t("Phone", "ফোন")}: ${v("phone")}`, `${t("Kind", "ধরন")}: ${t(KINDS[what]!.name)}`, `${t("People", "লোকবল")}: ${t(SIZES[size]!)}`, `${t("Demo", "ডেমো")}: ${t(PLACES[place]!)}`].join("\n"));
  };
  const row = (name: W, list: W[], at: number, set: (i: number) => void, icons?: string[]) => <fieldset><legend>{t(name)}</legend><div>{list.map((x, i) => <button type="button" key={x[0]} aria-pressed={i === at} onClick={() => set(i)}>{icons && <Icon name={icons[i]!} size={17} />}{t(x)}</button>)}</div></fieldset>;
  return (
    <section className="meet" id="meet"><div className="wrap">
      <div className="why-meet"><h2>{t("See your ERP before you decide.", "সিদ্ধান্তের আগে")} <mark>{t("We show it ourselves.", "ERP-টা নিজের চোখে দেখুন")}</mark></h2>
        <ol>{GET.map((g) => <li key={g.name[0]}><i><Icon name={g.icon} size={21} /></i><b>{t(g.name)}</b><span>{t(g.text)}</span></li>)}</ol>
        <p>{t("Do you prefer to talk?", "ফোনে কথা বলতে চান?")}{CONTACT.phones.map((p, i) => <a key={p} href={tel(p)}><Icon name="phone" size={18} /><b>{p}</b>{i > 0 && <small>{t(CONTACT.who[i]!)}</small>}</a>)}</p></div>
      <form onSubmit={go}>
        <h3>{t("Ask for a demo", "ডেমোর সময় নিন")}</h3>
        {row(["What is your company?", "আপনার কোম্পানি কিসের?"], KINDS.map((k) => k.name), what, setWhat, KINDS.map((k) => k.icon))}
        {row(["How many people work there?", "কত মানুষ কাজ করেন?"], SIZES, size, setSize)}
        {row(["Where do you want to see it?", "কোথায় দেখবেন?"], PLACES, place, setPlace)}
        <div className="lines"><label className="wide">{t("Company", "কোম্পানির নাম")}<input name="company" required autoComplete="organization" /></label><label>{t("Your name", "আপনার নাম")}<input name="name" required autoComplete="name" /></label><label>{t("Phone number", "ফোন নম্বর")}<input name="phone" type="tel" inputMode="tel" required autoComplete="tel" /></label></div>
        <button className="btn big main" type="submit"><Icon name="whatsapp" size={20} weight="bold" />{t("Send on WhatsApp", "WhatsApp-এ পাঠান")}</button>
        <small>{t("WhatsApp opens with your answers in it. Just press send.", "WhatsApp খুলবে, সব লেখা থাকবে। শুধু সেন্ড চাপুন।")}</small>
      </form>
    </div></section>
  );
}
