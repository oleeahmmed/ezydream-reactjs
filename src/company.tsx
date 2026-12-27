import { useState, type ReactNode } from "react";
import { CLIENTS, CONTACT, TEAM } from "./content";
import { Icon } from "./icons";
import { num, t, to, type W } from "./lang";
import { demoLink } from "./names";
import { Asks } from "./promise";
import { BIG, Head, screen, tel } from "./shared";

/* What we mostly do: the ERP of a large company. The parts look like the ERP itself: its cover, its tabs, its window and its table. */
export { BIG };

/** One department, one real page of the ERP. The key is the system, the number its picture, and "phone" its picture on a phone. */
export interface Room { key: string; n: number; phone?: string; icon: string; name: W; says: W }
const ROOMS: Room[] = [
  { key: "erp", n: 1, icon: "chart", name: ["Management", "ম্যানেজমেন্ট"], says: ["Sales, profit, cash and every branch, on one page.", "বিক্রি, লাভ, ক্যাশ আর প্রতিটা শাখা, এক পাতায়।"] },
  { key: "production", n: 1, icon: "factory", name: ["Production", "প্রোডাকশন"], says: ["What to make today, what is being made, and what is short.", "আজ কী বানাতে হবে, কী চলছে, কোন কাঁচামাল কম।"] },
  { key: "inventory", n: 1, icon: "package", name: ["Stock", "স্টক ও গুদাম"], says: ["Every warehouse, with the lowest level and the value.", "প্রতিটা গুদামের মাল, সর্বনিম্ন সীমা আর দাম।"] },
  { key: "accounting", n: 2, icon: "wallet", name: ["Accounts", "হিসাব বিভাগ"], says: ["What you owe, what you will receive, and where the money is.", "কাকে দেবেন, কার কাছে পাবেন, টাকা কোথায় আছে।"] },
  { key: "crm", n: 1, icon: "handshake", name: ["Sales", "সেলস"], says: ["Every possible sale, from the first talk to the order.", "প্রথম কথা থেকে অর্ডার পর্যন্ত প্রতিটা সেলস।"] },
  { key: "hr", n: 1, icon: "users", name: ["HR", "HR ও বেতন"], says: ["Who came, who is on leave, and what waits for a yes.", "কে এসেছে, কে ছুটিতে, কোনটা অনুমোদনের অপেক্ষায়।"] },
];

/** The ERP on the page: pick a department and see its real screen. */
export function Rooms({ rooms = ROOMS, note }: { rooms?: Room[]; /** Instead of a link to the live demo. */ note?: W }) {
  const [at, set] = useState(0), [was, leave] = useState(-1), [seen, see] = useState([0]), pick = (i: number) => { if (i === at) return; leave(at); set(i); see((s) => (s.includes(i) ? s : [...s, i])); }, room = rooms[at]!;
  return (
    <div className="rooms">
      <div className="seg" role="group" aria-label={t("Departments", "বিভাগ")}>{rooms.map((r, i) => <button key={r.name[0]} aria-pressed={i === at} onClick={() => pick(i)} onPointerEnter={() => see((s) => (s.includes(i) ? s : [...s, i]))}><Icon name={r.icon} size={18} />{t(r.name)}</button>)}</div>
      <p aria-live="polite">{t(room.says)}{note ? <span>{t(note)}</span> : <a href={demoLink(room.key)} target="_blank" rel="noreferrer">{t("Open this page live", "এই পাতাটা লাইভ দেখুন")}<Icon name="out" size={15} /></a>}</p>
      <div className="window" data-scroll data-tilt>{rooms.map((r, i) => seen.includes(i) && (
        <picture key={r.name[0]} className={i === at ? "on" : i === was ? "gone" : ""}><source media="(max-width: 760px)" srcSet={`/sys/${r.key}-${r.phone ?? "m"}-420.webp 420w, /sys/${r.key}-${r.phone ?? "m"}-840.webp 840w`} sizes="min(72vw, 300px)" /><img {...screen(r.key, r.n)} sizes="(max-width: 1240px) 96vw, 1200px" width="1440" height="900" alt={i === at ? t(`EzyDream ERP, the page for ${r.name[0].toLowerCase()}`, `EzyDream ERP-র ${r.name[1]} পাতা`) : ""} aria-hidden={i !== at} fetchPriority={i ? "auto" : "high"} /></picture>
      ))}{[rooms[1]!, rooms[2]!, rooms[5]!].map((r) => <span key={r.name[0]} className="cube only-d" aria-hidden>{[0, 1, 2, 3, 4, 5].map((n) => <i key={n}><Icon name={r.icon} size={34} /></i>)}</span>)}</div>
    </div>
  );
}

/** The opening: the words on top, the ERP under it. */
export function BigTop({ title, text, rooms, children }: { title: W; text: W; rooms?: ReactNode; children?: ReactNode }) {
  return (
    <section className="hero big-top"><div className="wrap">
      <div className="opening"><h1>{t(title)}</h1><div><p>{t(text)}</p><div className="row">{children}</div></div></div>
      {rooms ?? <Rooms />}
    </div></section>
  );
}
export const TalkErp = () => <a className="btn big gold" href="#meet"><Icon name="monitor" size={19} />{t("Ask for an ERP demo", "ERP-র ডেমো চাই")}</a>;

/** The companies with an ERP or another system for a whole company, each with what we made. */
const WORK = ["Industrial ERP", "Garment ERP", "Production ERP", "Manufacturing ERP", "Construction ERP", "Billing", "Retail POS and CRM", "Courier software"];
export function Projects({ short }: { short?: boolean }) {
  const list = WORK.map((w) => CLIENTS.find((c) => c.work[0] === w)!).slice(0, short ? 6 : 8);
  return (
    <section className="projects"><div className="wrap">
      <Head title={["Companies we built it for", "যেসব প্রতিষ্ঠানের কাজ করেছি"]} text={["Factories, a garment maker, a construction company in Saudi Arabia and the power board. Each one works in its own way, so each one got its own system.", "ফ্যাক্টরি, গার্মেন্টস, সৌদি আরবের কনস্ট্রাকশন কোম্পানি, বিদ্যুৎ উন্নয়ন বোর্ড। একেকজনের কাজের ধরন একেক রকম, তাই সিস্টেমও যার যার মতো।"]}>{short && <a className="btn" href={to("clients")}>{t("All clients", "সব ক্লায়েন্ট")}<Icon name="right" size={15} /></a>}</Head>
      <ul className={list.length > 6 ? "built-for four" : "built-for"}>{list.map((c) => <li key={c.name}><i><img src={`/clients/${c.logo}.webp`} alt="" loading="lazy" decoding="async" /></i><h3>{t(c.work)}</h3><p><b>{c.name}</b>{[t(c.place ?? ["Bangladesh", "বাংলাদেশ"]), c.year && num(c.year)].filter(Boolean).join(", ")}</p></li>)}</ul>
    </div></section>
  );
}

/** A real order, so it has numbers. */
const PHASES: { name: W; text: W; out: W }[] = [
  { name: ["Survey", "সার্ভে"], text: ["We sit with every department and write down how the work goes today.", "প্রতিটা বিভাগের সাথে বসে লিখে নিই এখন কাজ কীভাবে চলে।"], out: ["A list of what you need", "আপনার চাহিদার তালিকা"] },
  { name: ["Plan and agreement", "পরিকল্পনা ও চুক্তি"], text: ["What the ERP has, what we build for you, what it costs, and which part comes first.", "ERP-তে কী আছে, কী বানাতে হবে, খরচ কত, কোন অংশ আগে চালু হবে।"], out: ["Everything in writing", "সবকিছু লিখিত"] },
  { name: ["Setup and building", "সেটআপ ও ডেভেলপমেন্ট"], text: ["Your approval steps, forms and reports. You see each part before it is finished.", "আপনার নিয়মে অনুমোদনের ধাপ, ফর্ম আর রিপোর্ট। শেষ করার আগেই প্রতিটা অংশ দেখে নেবেন।"], out: ["An ERP that works your way", "আপনার নিয়মে চলা ERP"] },
  { name: ["Old data and training", "পুরোনো ডেটা ও ট্রেনিং"], text: ["We bring the data from Excel or the old software. You check the totals next to each other. Everybody learns their own job.", "এক্সেল বা পুরোনো সফটওয়্যার থেকে ডেটা আনি, দুই হিসাব পাশাপাশি মিলিয়ে নেন। যার যা কাজ, সে সেটুকুই শেখে।"], out: ["Totals that match", "মিলে যাওয়া হিসাব"] },
  { name: ["Go live and support", "চালু ও সাপোর্ট"], text: ["One part after the other goes live. After that we are there day and night, by phone and WhatsApp.", "একটার পর একটা অংশ চালু হয়। এরপর ফোনে আর WhatsApp-এ দিনে-রাতে পাশে থাকি।"], out: ["Support 24 hours", "২৪ ঘণ্টা সাপোর্ট"] },
];
export const Phases = ({ more }: { more?: boolean }) => (
  <section className="phases pale"><div className="wrap">
    <Head title={["How we put an ERP into a large company", "বড় কোম্পানিতে ERP যেভাবে চালু করি"]} text={["The ERP of a whole company takes 3 to 12 months. We go part by part, so the first department starts early.", "পুরো কোম্পানির ERP চালু হতে ৩ থেকে ১২ মাস লাগে। এক এক অংশ করে এগোই, তাই প্রথম বিভাগ আগেই কাজ শুরু করতে পারে।"]}>{more && <a className="btn" href={to(BIG)}>{t("More about it", "বিস্তারিত")}<Icon name="right" size={15} /></a>}</Head>
    <ol>{PHASES.map((p, i) => <li key={p.name[0]}><i>{num(i + 1)}</i><b>{t(p.name)}</b><span>{t(p.text)}</span><em><Icon name="tick" size={15} weight="bold" />{t(p.out)}</em></li>)}</ol>
  </div></section>
);

/** What a large company asks for, and a small one does not. */
const NEEDS: { icon: string; name: W; text: W }[] = [
  { icon: "buildings", name: ["Many branches and companies", "একাধিক শাখা ও কোম্পানি"], text: ["Each one has its own stock, cash and staff. The head office sees them together, or one by one.", "প্রত্যেকের আলাদা স্টক, ক্যাশ আর কর্মী। হেড অফিস একসাথে দেখে, আবার আলাদা করেও দেখে।"] },
  { icon: "check", name: ["Your own approval steps", "নিজের নিয়মে অনুমোদন"], text: ["Who says yes to a purchase, a discount or a leave request is set the way your company works.", "কেনাকাটা, ছাড় বা ছুটি কে অনুমোদন করবেন, সেটা আপনার কোম্পানির নিয়মেই ঠিক হয়।"] },
  { icon: "shield", name: ["Everybody sees only their work", "যার যেটুকু কাজ, সেটুকুই দেখবে"], text: ["Access goes by job. Your data is in a separate database and belongs to you.", "পদ অনুযায়ী অ্যাক্সেস। আপনার ডেটা আলাদা ডেটাবেসে, মালিকও আপনি।"] },
  { icon: "repeat", name: ["Works with what you have", "এখনকার সিস্টেমের সাথে সংযোগ"], text: ["We connect it to your accounts software, website, payment service and fingerprint machine.", "হিসাবের সফটওয়্যার, ওয়েবসাইট, পেমেন্ট আর ফিঙ্গারপ্রিন্ট মেশিনের সাথে যুক্ত করি।"] },
  { icon: "chart", name: ["Reports the way you draw them", "আপনার ছকেই রিপোর্ট"], text: ["Show us the report your management reads today. We build the same one, and it fills itself.", "ম্যানেজমেন্ট এখন যে রিপোর্ট দেখে, সেটা দেখান। ওই ছকেই বানিয়ে দিই, নিজে নিজে ভরে যাবে।"] },
  { icon: "percent", name: ["Accounts and VAT of Bangladesh", "বাংলাদেশের হিসাব ও ভ্যাট"], text: ["Mushak forms, salary sheet and bank, with a chartered accountant as our adviser.", "মূসক ফর্ম, বেতন শিট আর ব্যাংক। পরামর্শে আছেন একজন চার্টার্ড অ্যাকাউন্ট্যান্ট।"] },
];
export const Needs = () => (
  <section className="needs"><div className="wrap">
    <Head title={["What a large company needs from its ERP", "বড় কোম্পানির ERP-তে যা লাগে"]} text={["A small shop can do without these. You cannot.", "ছোট দোকানের এগুলো না হলেও চলে, আপনার চলবে না।"]} />
    <ul>{NEEDS.map((n) => <li key={n.name[0]}><Icon name={n.icon} size={22} /><div><b>{t(n.name)}</b><span>{t(n.text)}</span></div></li>)}</ul>
  </div></section>
);

/** The ERPs we work with. Odoo is first, because most of our work is in it. We are nobody's official partner, so the page never says so. */
const WHY_ODOO: W[] = [["The Community edition has no licence fee", "Community সংস্করণে লাইসেন্স ফি নেই"], ["The code is open, so it can be changed to fit your work", "কোড খোলা, তাই আপনার কাজের মতো করে বদলানো যায়"], ["It can run on your own server", "আপনার নিজের সার্ভারেও চলে"], ["Another team can take it over, you are not tied to us", "চাইলে অন্য টিমও চালাতে পারবে, আপনি আমাদের কাছে আটকা নন"]];
const OTHERS: { name: string; kind: W; text: W }[] = [
  { name: "SAP Business One", kind: ["Licence from SAP", "SAP-এর লাইসেন্স লাগে"], text: ["For a company that already has SAP, or whose head office asks for it.", "যাদের SAP আগে থেকেই আছে, বা হেড অফিস SAP চায়।"] },
  { name: "ERPNext", kind: ["Open source", "ওপেন সোর্স"], text: ["Also open source, for a company that prefers it to Odoo.", "এটাও ওপেন সোর্স। Odoo-র বদলে যারা এটা চান, তাদের জন্য।"] },
  { name: "QuickBooks", kind: ["Accounts", "হিসাবের সফটওয়্যার"], text: ["For a company that needs accounts first, and not yet a whole ERP.", "যাদের আগে শুধু হিসাবটা দরকার, পুরো ERP এখনই নয়।"] },
];
export const Platforms = () => (
  <section className="platforms"><div className="wrap">
    <Head title={["We mostly build with Odoo", "বেশির ভাগ ERP আমরা Odoo দিয়ে বানাই"]} text={["Because it is open source. We also work with SAP Business One, ERPNext and QuickBooks.", "কারণ এটা ওপেন সোর্স। SAP Business One, ERPNext আর QuickBooks নিয়েও কাজ করি।"]} />
    <div className="two">
      <div className="odoo"><h3>Odoo</h3><p>{t("Sales, stock, production, accounts and HR in one system.", "সেলস, স্টক, প্রোডাকশন, হিসাব আর HR, এক সিস্টেমে।")}</p><ul>{WHY_ODOO.map((x) => <li key={x[0]}><Icon name="tick" size={17} weight="bold" />{t(x)}</li>)}</ul></div>
      <ul className="other-erps">{OTHERS.map((o) => <li key={o.name}><h3>{o.name}</h3><em>{t(o.kind)}</em><p>{t(o.text)}</p></li>)}</ul>
    </div>
    <p className="note">{t("Odoo, SAP Business One, ERPNext and QuickBooks are names of their owners.", "Odoo, SAP Business One, ERPNext ও QuickBooks নামগুলো যার যার মালিকের।")}</p>
  </div></section>
);

/** Who does the work, and the way to them. */
export const Crew = () => (
  <section className="crew pale"><div className="wrap">
    <div><Head title={["Our own engineers do the work", "কাজটা করেন আমাদের নিজস্ব ইঞ্জিনিয়াররা"]} text={["Survey, building, training and support are done by our own team in Dhaka. When you call, you talk to people who know the software from the inside.", "সার্ভে, ডেভেলপমেন্ট, ট্রেনিং আর সাপোর্ট, সব করে ঢাকায় আমাদের নিজের টিম। ফোন দিলে কথা হবে এমন মানুষের সাথে, যাঁরা সফটওয়্যারটা ভেতর থেকে চেনেন।"]} /><div className="row"><a className="btn main big" href="#meet">{t("Ask for a meeting", "মিটিং ঠিক করুন")}</a><a className="btn big" href={tel(CONTACT.phones[1]!)}><Icon name="phone" />{CONTACT.phones[1]}<small>{t(CONTACT.who[1]!)}</small></a></div></div>
    <ul className="sheet-table">{TEAM[0]!.people.slice(0, 6).map(([name, role]) => <li key={name}><i>{name.replace(/^(Md\.|Muhammad|Mohammad)\s+/, "").split(" ").map((x) => x[0]).slice(0, 2).join("")}</i><b>{name}</b><span>{t(role)}</span></li>)}</ul>
  </div></section>
);

/** Questions of a large company, answered with what we already promise elsewhere on the website. */
export const BIG_ASKS: { icon: string; q: W; a: W }[] = [
  { icon: "stack", q: ["Which ERP do you work with?", "আপনারা কোন ERP নিয়ে কাজ করেন?"], a: ["Mostly Odoo, because it is open source and can be changed to fit your work. We also work with SAP Business One, ERPNext and QuickBooks.", "বেশির ভাগ Odoo, কারণ এটা ওপেন সোর্স আর আপনার কাজের মতো করে বদলানো যায়। SAP Business One, ERPNext আর QuickBooks নিয়েও কাজ করি।"] },
  { icon: "clock", q: ["How long does an ERP project take?", "ERP চালু করতে কত দিন লাগে?"], a: ["3 to 12 months for a whole company. It depends on the number of departments and on what has to be built. The first part starts early.", "পুরো কোম্পানির জন্য ৩ থেকে ১২ মাস। কয়টা বিভাগ, আর কতটুকু নতুন করে বানাতে হবে, তার উপর নির্ভর করে। প্রথম অংশ আগেই চালু হয়।"] },
  { icon: "tag", q: ["What does an ERP cost for a large company?", "বড় কোম্পানির ERP-র খরচ কত?"], a: ["It depends on the people, the branches and what we build for you. After the survey you get the whole price in writing, before you pay.", "ইউজার, শাখা আর আপনার জন্য কী কী বানাতে হবে, তার উপর। সার্ভের পর পুরো দাম লিখে জানাই, টাকা দেওয়ার আগেই।"] },
  { icon: "repeat", q: ["We already use other software. Do we have to throw it away?", "আমাদের তো সফটওয়্যার আছে। সেটা কি ফেলে দিতে হবে?"], a: ["No. We can connect the ERP to it, or bring your data over and replace it later, one part at a time.", "না। ERP-র সাথে সেটা যুক্ত করা যায়। চাইলে ডেটা এনে ধীরে ধীরে এক এক অংশ বদলানো যায়।"] },
  { icon: "wrench", q: ["Can you build a process that only we have?", "আমাদের নিজস্ব নিয়মের কাজ বানিয়ে দিতে পারবেন?"], a: ["Yes, much of our work is like that. It goes into the agreement, we build it and show it to you, and you check your own list before we call it finished.", "হ্যাঁ, আমাদের বেশির ভাগ কাজই এমন। চুক্তিতে লেখা থাকে, বানিয়ে দেখাই, আপনি নিজের তালিকা মিলিয়ে বুঝে নেন।"] },
];
export const BigAsks = () => <Asks title={["Questions before an ERP project", "ERP শুরুর আগে যা জানতে চান"]} list={BIG_ASKS} />;
