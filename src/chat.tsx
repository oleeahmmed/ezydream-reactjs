import { BIG, BIG_ASKS } from "./company";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { BUYERS, buyerOf } from "./buyers";
import { CHAT, CONTACT, QUESTIONS } from "./content";
import { Icon } from "./icons";
import { isBn, t, to, type W } from "./lang";
import { demoLink, nameOf } from "./names";
import { fromText, startOf } from "./price";
import { chat, tel } from "./shared";

/* The chat answers by itself with what is written here and in content.ts. It has no server and sends nothing: it looks for known words in the question.
   What it does not know goes to WhatsApp, with the questions already in the message. */
interface Said { me?: boolean; text: string; /** A system: show its demo and page. */ show?: string; link?: [page: string, name: string]; human?: boolean }

/** Words that people write, in Bangla, in English and in Bangla with English letters. */
const SYSTEMS: Record<string, string> = {
  school: "school madrasa madrasah college kindergarten student teacher guardian exam result admission স্কুল মাদ্রাসা মাদরাসা কলেজ কিন্ডারগার্টেন ছাত্র শিক্ষক অভিভাবক পরীক্ষা রেজাল্ট ভর্তি কোচিং coaching iskul",
  pos: "pos shop dokan store supershop counter barcode retail grocery দোকান সুপার কাউন্টার বারকোড মুদি",
  fashion: "fashion clothes cloth clothing shoe shoes boutique saree panjabi tailor size kapor juta shari kapod কাপড় কাপড় জুতা জুতো শাড়ি শাড়ি পাঞ্জাবি বুটিক দর্জি সাইজ ফ্যাশন", pharmacy: "pharmacy pharmacie medicine drug osudh oshudh farmesi generic expiry prescription ফার্মেসি ফার্মেসী ওষুধ ঔষধ মেয়াদ মেয়াদ প্রেসক্রিপশন জেনেরিক",
  distribution: "dealer dealers distributor distribution sr dsr van route market paribeshok ডিলার ডিস্ট্রিবিউটর ডিস্ট্রিবিউশন এসআর পরিবেশক রুট মার্কেট",
  restaurant: "restaurant resturant cafe kitchen food রেস্টুরেন্ট ক্যাফে কিচেন হোটেলের খাবার খাবার", hotel: "hotel resort room booking হোটেল রিসোর্ট রুম বুকিং",
  build: "rod cement hardware brick sand tin tiles রড সিমেন্ট হার্ডওয়্যার হার্ডওয়্যার ইট বালু টিন টাইলস পাইপ", isp: "isp internet dish cable broadband mikrotik router ইন্টারনেট ডিশ ক্যাবল ব্রডব্যান্ড রাউটার আইএসপি", showroom: "showroom mobile phone electronics furniture bike motorcycle fridge kisti installment emi শোরুম মোবাইল ইলেকট্রনিক্স ফার্নিচার বাইক মোটরসাইকেল ফ্রিজ কিস্তি",
  hr: "hr hrm payroll salary attendance leave staff employee beton hajira chuti বেতন হাজিরা ছুটি কর্মী এইচআর", accounting: "account accounts accounting vat mushak hisab profit হিসাব ভ্যাট মূসক লাভ একাউন্ট অ্যাকাউন্ট",
  inventory: "stock inventory warehouse godown gudam purchase স্টক গুদাম মজুদ মাল কেনাকাটা পারচেজ", production: "production factory manufacturing bom প্রোডাকশন ফ্যাক্টরি কারখানা উৎপাদন",
  crm: "crm sales lead customer quotation wholesale সেলস কাস্টমার কোটেশন পাইকারি", project: "project task kanban প্রজেক্ট টাস্ক", helpdesk: "helpdesk ticket complaint অভিযোগ টিকেট", fleet: "vehicle car truck fleet repair গাড়ি ট্রাক মেরামত", erp: "erp software company group ইআরপি কোম্পানি সফটওয়্যার",
};
const PRICE: W = ["Small software starts at Tk 500 a month, a large ERP at Tk 20,000. More people, branches or parts cost a bit more. You get the whole price in writing.", "ছোট সফটওয়্যার মাসে ৫০০ টাকা থেকে, বড় ERP ২০,০০০ টাকা থেকে শুরু। ইউজার, শাখা বা মডিউল বেশি হলে একটু বাড়ে। পুরো দাম লিখে জানাব।"];
const ALL: { words: string; say: W; link?: [string, W]; human?: boolean }[] = [
  { words: "price cost dam taka koto rate charge fee monthly package দাম খরচ টাকা কত প্যাকেজ মূল্য", say: PRICE, link: ["pricing", ["See the prices", "সব দাম দেখুন"]] },
  { words: "odoo sap erpnext quickbooks opensource platform ওডু ওডো স্যাপ কুইকবুকস", say: BIG_ASKS[0]!.a, link: [BIG, ["ERP for large companies", "বড় কোম্পানির ERP"]] },
  { words: "garment garments গার্মেন্টস গার্মেন্ট poshak পোশাক textile টেক্সটাইল merchandising মার্চেন্ডাইজিং tna buyer বায়ার shipment শিপমেন্ট knit woven rmg", say: ["We make ERP for garment factories. Tell us how many lines and people you have, and we show you how it fits.", "আমরা গার্মেন্টস ফ্যাক্টরির ERP বানাই। কয়টা লাইন আর কত মানুষ বলুন, আপনার কাজের সাথে কীভাবে মেলে দেখাব।"], link: ["garments-erp", ["Garments ERP", "গার্মেন্টস ERP"]], human: true },
  { words: "demo try dekhte dekhao test ডেমো দেখতে দেখান চালিয়ে", say: ["Every system has a free demo. One click and you are in.", "সব সফটওয়্যারের ফ্রি ডেমো আছে। এক ক্লিকেই ঢুকে যাবেন।"], link: ["demo", ["Pick a demo", "ডেমো বেছে নিন"]] },
  { words: "address office where thikana kothay ঠিকানা অফিস কোথায় visit", say: [`${CONTACT.street[0]}, ${CONTACT.area[0]}. Call before you come.`, `${CONTACT.street[1]}, ${CONTACT.area[1]}। আসার আগে একটা ফোন দিন।`], link: ["contact", ["Open the map", "ম্যাপ দেখুন"]] },
  { words: "open closed holiday friday saturday khola bondhodin chuti খোলা ছুটির শুক্রবার শনিবার", say: ["We are open 7 days a week, 9:00 to 18:00. Support by phone and WhatsApp is there day and night.", "সপ্তাহের ৭ দিনই খোলা, সকাল ৯টা থেকে সন্ধ্যা ৬টা। ফোন আর WhatsApp-এ সাপোর্ট দিনে-রাতে।"], link: ["contact", ["Phone and address", "ফোন ও ঠিকানা"]] },
  { words: "call phone number contact human person manush kotha ফোন নম্বর যোগাযোগ মানুষ কথা", say: ["You can talk to us right now.", "এখনই আমাদের সাথে কথা বলতে পারেন।"], human: true },
  { words: "facebook fraud fake cheat potarok bondho palabe company jachai why keno ফেসবুক প্রতারণা প্রতারক বন্ধ পালাবে উধাও যাচাই কেন", say: QUESTIONS.find((q) => q.q[0].startsWith("What if your company"))!.a, link: ["why", ["Check us first", "আগে যাচাই করুন"]] },
  { words: "missing feature add nei nai custom change customize modify bodlano ফিচার নেই যোগ কাস্টম কাস্টমাইজ বদলে বাড়তি", say: QUESTIONS.find((q) => q.q[0].startsWith("Something I need"))!.a, human: true }, { words: "guarantee warranty trust gurantee bissas গ্যারান্টি গ্যারান্টি ওয়ারেন্টি বিশ্বাস ভরসা", say: QUESTIONS.find((q) => q.q[0].startsWith("What do you guarantee"))!.a, link: ["refund", ["Read the rules", "নিয়মগুলো পড়ুন"]] },
  { words: "offline net load নেট অফলাইন", say: QUESTIONS.find((q) => q.q[0].startsWith("What if the internet"))!.a }, { words: "training learn shikha শেখা শেখাবেন ট্রেনিং computer কম্পিউটার", say: QUESTIONS.find((q) => q.q[0].startsWith("My staff"))!.a },
  { words: "long days time koto din somoy দিন সময় সময় কতদিন", say: QUESTIONS.find((q) => q.q[0].startsWith("How long"))!.a }, { words: "data safe security backup ডেটা নিরাপদ তথ্য", say: QUESTIONS.find((q) => q.q[0].startsWith("Who owns"))!.a, link: ["privacy", ["How we treat data", "ডেটার নিয়ম"]] },
  { words: "website site ecommerce online ওয়েবসাইট ওয়েবসাইট অনলাইন", say: ["We make websites and online shops, and they can work with your software.", "আমরা ওয়েবসাইট ও অনলাইন শপ বানাই, আপনার সফটওয়্যারের সাথে যুক্তও করা যায়।"], link: ["websites", ["See our websites", "আমাদের ওয়েবসাইট দেখুন"]] },
  { words: "ai agent bot voice এআই এজেন্ট", say: ["Our AI picks up the phone, answers on WhatsApp and writes the order.", "আমাদের AI ফোন ধরে, WhatsApp-এ উত্তর দেয়, অর্ডার লিখে রাখে।"], link: ["ai-agents", ["See the AI", "AI দেখুন"]] },
  { words: "support help problem somossa সাপোর্ট সমস্যা সাহায্য", say: ["Support is open 24 hours. Are you our customer already? Write what happened and add a picture of the screen.", "সাপোর্ট ২৪ ঘণ্টা খোলা। আপনি কি আমাদের কাস্টমার? কী হয়েছে লিখুন, স্ক্রিনের একটা ছবি দিন।"], link: ["support", ["How support works", "সাপোর্ট যেভাবে পাবেন"]], human: true },
  { words: "refund cancel ferot ফেরত বাতিল", say: ["The rules are short. Read them here.", "নিয়মগুলো ছোট করে এখানে লেখা আছে।"], link: ["refund", ["Refund and cancelling", "টাকা ফেরত ও বাতিল"]] },
  { words: "bangla language ভাষা বাংলা", say: QUESTIONS.find((q) => q.q[0] === "Is it in Bangla?")!.a }, { words: "hi hello salam assalamu হাই হ্যালো সালাম আসসালামু", say: ["Hello! What do you do? Then I show you the right software.", "ওয়ালাইকুম আসসালাম! আপনি কী করেন বলুন, ঠিক সফটওয়্যারটা দেখিয়ে দিই।"] }, { words: "thanks thank dhonnobad ধন্যবাদ", say: ["You are welcome!", "আপনাকেও ধন্যবাদ!"] },
];
/** How many known words are in the question. Bangla words get endings (স্কুলের), so the beginning of a word is enough when it is long. */
const score = (words: string, q: string[]) => words.split(" ").reduce((n, w) => n + (q.some((x) => x === w || (w.length > 3 && x.startsWith(w))) ? 1 : 0), 0);
function answer(text: string): Said {
  const q = text.toLowerCase().replace(/[^\p{L}\p{M}\p{N}\s]/gu, " ").split(/\s+/).filter(Boolean);
  const best = <T,>(list: T[], of: (x: T) => string) => list.map((x) => [score(of(x), q), x] as const).sort((a, b) => b[0] - a[0])[0]!;
  const [s, key] = best(Object.keys(SYSTEMS), (k) => SYSTEMS[k]!), [g, a] = best(ALL, (x) => x.words);
  if (!s && !g) return { text: t("I do not know that one. Our people do: send it on WhatsApp, the text is ready.", "এটা আমার জানা নেই, আমাদের মানুষ জানে। WhatsApp-এ পাঠান, লেখা তৈরি আছে।"), human: true };
  // "How much is the school software" gets the price, and the school next to it.
  if (g >= s && g) return { text: a.say === PRICE && s ? `${t(nameOf(key)!.name)}: ${t(fromText(startOf(key)))}${isBn() ? "।" : "."} ${t("The rest depends on people, branches and parts. You get it in writing.", "বাকিটা ইউজার, শাখা আর মডিউলের উপর। পুরো দাম লিখে জানাব।")}` : t(a.say), ...(a.link ? { link: [a.link[0], t(a.link[1])] as [string, string] } : {}), ...(a.human ? { human: true } : {}), ...(s ? { show: key } : {}) };
  return { text: t(`${nameOf(key)!.name[0]}: ${nameOf(key)!.line[0].toLowerCase()}. Open it and press every button.`, `"${nameOf(key)!.name[1]}" আপনার জন্য। ${nameOf(key)!.line[1]}। খুলে সব বাটন চেপে দেখুন।`), show: key };
}
const openNow = () => { const d = new Date(Date.now() + 6 * 36e5), h = CONTACT.open[d.getUTCDay()]; return !!h && d.getUTCHours() >= h[0] && d.getUTCHours() < h[1]; };

type Woot = { toggle(v: string): void };
/** Loads Chatwoot when somebody asks for a person, not before. Our own box closes when it is there. If it cannot load, WhatsApp opens. */
function person(close: () => void, message: string) {
  const w = window as unknown as { $chatwoot?: Woot; chatwootSettings?: object; chatwootSDK?: { run(o: object): void } }, { url, token } = CHAT.chatwoot;
  if (w.$chatwoot) { w.$chatwoot.toggle("open"); return close(); }
  w.chatwootSettings = { hideMessageBubble: true, position: "right", locale: isBn() ? "bn" : "en" }; addEventListener("chatwoot:ready", () => { w.$chatwoot!.toggle("open"); close(); }, { once: true });
  const s = document.createElement("script"); s.src = `${url}/packs/js/sdk.js`; s.async = true; s.onload = () => w.chatwootSDK!.run({ websiteToken: token, baseUrl: url }); s.onerror = () => { s.remove(); location.href = chat(message); }; document.head.append(s);
}

const KEEP = "chat";
export default function Chat({ at, first, close }: { at: string; first: string; close: () => void }) {
  const here = nameOf(at) ?? nameOf(buyerOf(at)?.use[0] ?? ""), [said, set] = useState<Said[]>(() => { try { return JSON.parse(sessionStorage.getItem(KEEP) ?? "[]"); } catch { return []; } }), [text, type] = useState(""), end = useRef<HTMLDivElement>(null), field = useRef<HTMLInputElement>(null), done = useRef(""), [waits, wait] = useState(false);
  const send = (q: string) => { if (q.trim()) set((x) => [...x, { me: true, text: q.trim() }, answer(q)]); };
  useEffect(() => { if (first && done.current !== first) { done.current = first; send(first); } }, [first]);
  useEffect(() => { try { sessionStorage.setItem(KEEP, JSON.stringify(said.slice(-30))); } catch { /* A private window: nothing is kept. */ } end.current?.scrollIntoView({ block: "end" }); }, [said]);
  useEffect(() => { if (matchMedia("(hover: hover)").matches) field.current?.focus(); const key = (e: KeyboardEvent) => { if (e.key === "Escape") close(); }; addEventListener("keydown", key); return () => removeEventListener("keydown", key); }, [close]);
  const asked = said.filter((x) => x.me).map((x) => x.text), message = [t("Hello EzyDream.", "হ্যালো EzyDream,"), ...(here ? [`${t("About", "বিষয়")}: ${t(here.name)}`] : []), ...(asked.length ? [t("I want to know:", "আমি জানতে চাই:"), ...asked.slice(-5).map((x) => `- ${x}`)] : [t("I want to talk.", "আমি কথা বলতে চাই।")])].join("\n");
  const ask = () => { wait(true); person(close, message); };
  const live = !!CHAT.chatwoot.url && !!CHAT.chatwoot.token, on = openNow();
  const quick: [string, () => void][] = here ? [[t("What does it cost?", "দাম কত?"), () => send(t("What does it cost?", "দাম কত?"))], [t("How long does it take?", "চালু করতে কত দিন?"), () => send(t("How long does it take?", "চালু করতে কত দিন লাগে?"))], [t("Will you teach my staff?", "আমার লোককে শেখাবেন?"), () => send(t("Is there training for my staff?", "আমার কর্মীদের কি ট্রেনিং দেবেন?"))]] : BUYERS.map((b) => [t(b.name), () => set((x) => [...x, { me: true, text: t(b.name) }, { text: t(b.text), show: b.use[0]! }])]);
  const Bubble = ({ x }: { x: Said }): ReactNode => { const n = x.show ? nameOf(x.show) : undefined; return (
    <li className={x.me ? "me" : ""}><p>{x.text}</p>
      {(n || x.link || x.human) && <div>{x.link && <a className="btn main" href={to(x.link[0])}>{x.link[1]}</a>}{n && <a className={x.link ? "btn" : "btn main"} href={demoLink(n.key)} target="_blank" rel="noreferrer"><Icon name="play" size={14} weight="bold" />{t("Open the demo", "ডেমো খুলুন")}</a>}{n && at !== n.key && <a className="btn" href={to(n.key)}>{t("Read more", "বিস্তারিত")}</a>}{x.human && (live ? <button className="btn main" disabled={waits} onClick={ask}>{waits ? t("Opening…", "খুলছে…") : t("Talk to a person", "মানুষের সাথে কথা বলুন")}</button> : <a className="btn wa" href={chat(message)} target="_blank" rel="noreferrer"><Icon name="whatsapp" size={16} weight="bold" />{t("Send on WhatsApp", "WhatsApp-এ পাঠান")}</a>)}</div>}
    </li>); };
  return (
    <div className="chat" role="dialog" aria-label={t("Chat with EzyDream", "EzyDream চ্যাট")}>
      <header><img src="/mark.webp" alt="" /><p><b>EzyDream</b><span className={on ? "on" : ""}>{on ? t("Our office is open now", "এখন অফিস খোলা") : t("Office closed, support is open 24 hours", "অফিস বন্ধ, সাপোর্ট ২৪ ঘণ্টা খোলা")}</span></p><button onClick={close} aria-label={t("Close the chat", "চ্যাট বন্ধ করুন")}><Icon name="x" size={20} /></button></header>
      <nav aria-label={t("Talk to a person", "মানুষের সাথে কথা বলুন")}>
        {live && <button disabled={waits} onClick={ask}><Icon name="chat" size={18} />{waits ? t("Opening…", "খুলছে…") : t("A person", "মানুষ")}</button>}
        <a href={chat(message)} target="_blank" rel="noreferrer"><Icon name="whatsapp" size={18} weight="bold" />WhatsApp</a>
        {CHAT.messenger && <a href={`https://m.me/${CHAT.messenger}`} target="_blank" rel="noreferrer"><Icon name="messenger" size={18} weight="bold" />Messenger</a>}
        <a href={tel(CONTACT.phones[0]!)}><Icon name="phone" size={18} />{t("Call", "ফোন")}</a>
      </nav>
      <div className="talked"><ol aria-live="polite">
        <li><p>{here ? t(`Hello! Are you looking at ${here.name[0]}? Ask me anything. I am a robot, and I know when to call a person.`, `আসসালামু আলাইকুম! "${here.name[1]}" দেখছেন? যা জানতে চান লিখুন। আমি অটো উত্তর দিই, দরকার হলে মানুষের কাছে পাঠাই।`) : t("Hello! What do you do? Pick one, and I show you the software for it. I am a robot, and I know when to call a person.", "আসসালামু আলাইকুম! আপনি কী করেন? বেছে নিন, আপনার সফটওয়্যারটা দেখাই। আমি অটো উত্তর দিই, দরকার হলে মানুষের কাছে পাঠাই।")}</p></li>
        {said.map((x, i) => <Bubble key={i} x={x} />)}
      </ol>{said.length < 2 && <div className="quick">{quick.map(([name, go]) => <button key={name} onClick={go}>{name}</button>)}</div>}<div ref={end} /></div>
      <form onSubmit={(e: FormEvent) => { e.preventDefault(); send(text); type(""); }}><input ref={field} value={text} onChange={(e) => type(e.target.value)} placeholder={t("Write your question", "আপনার প্রশ্ন লিখুন")} aria-label={t("Your question", "আপনার প্রশ্ন")} maxLength={300} enterKeyHint="send" /><button aria-label={t("Send", "পাঠান")}><Icon name="send" size={20} weight="bold" /></button></form>
    </div>
  );
}
