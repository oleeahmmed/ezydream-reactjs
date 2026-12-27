import { useState, type FormEvent, type ReactNode } from "react";
import { CONTACT } from "./content";
import { Icon } from "./icons";
import { num, t, to, type W } from "./lang";
import { pitchOf, WORD } from "./pitch";
import { Head, send, tel } from "./shared";

const STEPS: { icon: string; name: W; text: W }[] = [
  { icon: "pen", name: ["We write it down", "শুরুতে লিখে নিই"], text: ["Everything you ask for goes on the list.", "আপনি যা যা চান, সব তালিকায় ওঠে।"] },
  { icon: "monitor", name: ["We build it and show it", "বানিয়ে চালিয়ে দেখাই"], text: ["You see each part working.", "প্রতিটা অংশ চলছে কি না, নিজে দেখবেন।"] },
  { icon: "check", name: ["You check, then you sign", "আপনি মেলাবেন, তারপর সই"], text: ["One line open? Then we are not finished.", "এক লাইনও বাকি থাকলে কাজ শেষ না।"] },
];

/** The handover list, to try out: the signature comes only when the visitor has ticked every line. */
function Handover({ lines, own }: { lines: W[]; own: number[] }) {
  const [ok, set] = useState(() => lines.map((_, i) => i < 2)), n = ok.filter(Boolean).length, all = n === lines.length;
  return (
    <div className={all ? "deal all" : "deal"}>
      <header><div><h3>{t("Handover list", "বুঝে নেওয়ার তালিকা")}</h3><p>{t("A sample. Tick the lines yourself.", "নমুনা। নিজে টিক দিয়ে দেখুন।")}</p></div><b role="status"><span>{num(n)}</span>/{num(lines.length)}<small>{t("right", "মিলেছে")}</small></b></header>
      <i className="fill" aria-hidden><i style={{ width: `${(n / lines.length) * 100}%` }} /></i>
      <ul>{lines.map((x, i) => <li key={x[0]}><label><input type="checkbox" checked={ok[i]} onChange={() => set(ok.map((v, k) => (k === i ? !v : v)))} /><i aria-hidden><Icon name="tick" size={16} weight="bold" /></i><span>{t(x)}{own.includes(i) && <small>{t("made for you", "আপনার জন্য বানানো")}</small>}</span></label></li>)}</ul>
      <footer><p>{all ? <><b>{t("All right. Now it is finished.", "সব মিলেছে। এবার কাজ শেষ।")}</b>{t("Only now do you sign.", "সই করবেন এখন, এর আগে না।")}</> : <><b>{t(`${lines.length - n} still open`, `আরও ${num(lines.length - n)}টা বাকি`)}</b>{t("So you do not sign yet.", "তাই এখনই সই না।")}</>}</p>
        <span className="sign"><svg viewBox="0 0 150 52" width="150" height="52" aria-hidden><path pathLength="1" d="M6 38C16 14 27 6 29 13s-14 27-7 27 14-22 20-22-6 19 1 19 9-15 14-15-3 14 3 14 9-24 15-29-4 30 3 29 9-13 14-13-1 12 5 12 14-9 39-15" /></svg><small>{t("Your signature", "আপনার সই")}</small></span></footer>
    </div>
  );
}

/** One small picture for each guarantee, in the order of WORD. */
const row = (text: W, end: ReactNode, off = false) => <span key={text[0]} className={off ? "off" : ""}>{t(text)}{end}</span>;
const SCENES: (() => ReactNode)[] = [
  () => <>{row(["Software", "সফটওয়্যার"], <s />)}{row(["Made for you", "আপনার জন্য বানানো"], <s />)}<strong>{t("Whole price", "পুরো দাম")}<em>{t("in writing", "লিখিত")}</em></strong></>,
  () => <>{([["Approval steps", "অনুমোদনের ধাপ"], ["Your own report", "নিজের রিপোর্ট"], ["Old data", "পুরোনো হিসাব"]] as W[]).map((x) => row(x, <Icon name="tick" size={15} weight="bold" />))}</>,
  () => <><q>{t("One column is missing in the report", "রিপোর্টে একটা ঘর আসছে না")}</q><q className="us">{t("Corrected. Please look.", "ঠিক করে দিয়েছি, দেখুন")}</q><strong>{t("Extra money", "বাড়তি টাকা")}<em>৳{num(0)}</em></strong></>,
  () => <>{row(["Stock", "স্টক"], <u />)}{row(["Accounts", "হিসাব"], <u />)}{row(["What you do not need", "যা লাগবে না"], <u />, true)}</>,
];

/** How the work ends, and what we guarantee in writing. "at" is the system of the page. */
export function InWriting({ at, own }: { at?: string; /** There is no live demo of it. */ own?: boolean }) {
  const pitch = pitchOf(at ?? ""), more = pitch?.more ?? [["Your own report", "নিজের মতো একটা রিপোর্ট"], ["Your own approval steps", "নিজের নিয়মে অনুমোদন"]] as W[];
  /** Websites and AI are made to order, so there is no demo to compare with. */
  const demo = !own && !pitch?.has;
  const lines: W[] = [demo ? ["Everything you saw in the demo", "ডেমোতে যা দেখেছেন, সব"] : own ? ["Everything in the agreement", "চুক্তিতে যা লেখা, সব"] : pitch!.has![0]!, more[0]!, more[1]!, ["Old data brought over", "পুরোনো হিসাব তোলা হয়েছে"], ["Your people can use it", "আপনার লোকজন চালাতে পারছেন"]];
  return (
    <section className="oath" id="promise"><div className="wrap">
      <div className="handover">
        <div>{demo ? <Head title={["We kept the demo simple. Yours will be complete.", "ডেমো সহজ রেখেছি, আপনারটা হবে পুরো"]} text={["The demo has only the work of every day, so that it does not confuse you. Is something missing? Tell us when you order, and we build it.", "মাথা যেন না ঘোরে, তাই ডেমোতে শুধু রোজকার কাজ। দরকারি কিছু নেই? নেওয়ার সময় বলবেন, আমরা বানিয়ে দেব।"]} /> : <Head title={["You check it. Then it is finished.", "আপনি মিলিয়ে নেবেন, তবেই কাজ শেষ"]} text={["We work by a list, not by word of mouth. The last say is yours.", "মুখের কথায় না, তালিকা ধরে কাজ। শেষ কথাটা আপনার।"]} />}
          <ol>{STEPS.map((x) => <li key={x.icon}><i><Icon name={x.icon} size={22} /></i><b>{t(x.name)}</b><span>{t(x.text)}</span></li>)}</ol></div>
        <Handover lines={lines} own={[1, 2]} />
      </div>
      <div className="vows"><Head title={["Four things we guarantee, in writing", "চারটা কথার গ্যারান্টি, লিখিত"]} text={["They stand in your agreement, not only on this page.", "শুধু এই পাতায় না, আপনার চুক্তিতেও লেখা থাকবে।"]}><a className="btn" href={to("refund")}>{t("Read the rules", "নিয়মগুলো পড়ুন")}<Icon name="right" size={15} /></a></Head>
        <ul>{WORD.map((x, i) => <li key={x.name[0]}><div aria-hidden>{SCENES[i]!()}</div><h3><i>{num(i + 1)}</i>{t(x.name)}</h3><p>{t(x.text)}</p></li>)}</ul></div>
    </div></section>
  );
}

/** Questions with their answers, and a place for a question that is not there. */
export function Asks({ title, list }: { title: W; list: { icon: string; q: W; a: W }[] }) {
  const [text, write] = useState("");
  const ask = (e: FormEvent) => { e.preventDefault(); send(`${t("Hello EzyDream. My question about the ERP:", "হ্যালো EzyDream, ERP নিয়ে আমার প্রশ্ন:")} ${text.trim()}`); };
  return (
    <section className="queries pale"><div className="wrap">
      <div className="aside"><Head title={title} text={["Press a question to see the answer.", "প্রশ্নে চাপ দিন, উত্তর সাথে সাথে।"]} />
        <form onSubmit={ask}><label htmlFor="query">{t("Is your question not here?", "আপনার প্রশ্নটা এখানে নেই?")}</label><p>{t("Write it. Our own people answer, not a robot.", "লিখে পাঠান। উত্তর দেবেন আমাদের টিমের মানুষ, রোবট না।")}</p>
          <textarea id="query" rows={3} required maxLength={400} value={text} onChange={(e) => write(e.target.value)} placeholder={t("For example: can it work with our machines?", "যেমন: আমাদের মেশিনের সাথে চলবে?")} />
          <button className="btn big" type="submit"><Icon name="whatsapp" size={20} weight="bold" />{t("Ask on WhatsApp", "WhatsApp-এ জিজ্ঞেস করুন")}</button>
          <a href={tel(CONTACT.phones[0]!)}><Icon name="phone" size={18} />{t("Or call", "অথবা ফোন করুন")} <b>{CONTACT.phones[0]}</b></a></form></div>
      <div className="list">{list.map((x, i) => <details key={x.q[0]} name="query" open={!i}><summary><i><Icon name={x.icon} size={22} /></i><span>{t(x.q)}</span><em aria-hidden /></summary><p>{t(x.a)}</p></details>)}</div>
    </div></section>
  );
}
