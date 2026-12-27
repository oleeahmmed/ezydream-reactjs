import { useState, type FormEvent } from "react";
import { Icon } from "./icons";
import { num, t, to, type W } from "./lang";
import { adName, adOf, NAMES } from "./names";
import { ASKED, pitchOf, WORD } from "./pitch";
import { fromText, startOf } from "./price";
import { Dots, Head, Mark, screen, send as post } from "./shared";

const go = (lines: string[]) => post(lines.join("\n"));
/** What to say about one product before showing it: the buyer's own thoughts on the left, and our answer beside a real page of the software. */
export function Talk({ at, good }: { at: string; good?: W[] }) {
  const p = pitchOf(at)!, [know, wrong, ours] = p.says, page = NAMES.some((s) => s.key === at) ? screen(at, 2) : null;
  return (
    <section className="pitch" id="why"><div className="wrap">
      <div className="pitch-top"><h2>{t(p.title).split("*").map((x, i) => (i % 2 ? <mark key={i}>{x}</mark> : x.trim() && <span key={i}>{x}</span>))}</h2>
        {good && <p className="whom"><b>{t("Made for", "যাদের জন্য")}</b>{good.map((x) => <span key={x[0]}>{t(x)}</span>)}</p>}</div>
      <div className="turns">
        <div className="yet"><p>{t(know)}</p><p>{t(wrong)}</p></div>
        <div className={page ? "now" : "now bare"}><i className="to" aria-hidden><Icon name="right" size={22} weight="bold" /></i>
          <div><p><Mark text={ours} /></p><a className="btn big main" href="#build">{t("Choose what you need", "কী কী লাগবে বেছে নিন")}<Icon name="down" size={17} weight="bold" /></a></div>
          {page && <div className="page" aria-hidden><Dots /><img {...page} sizes="(max-width: 760px) 150vw, 900px" width="1440" height="900" alt="" loading="lazy" decoding="async" /></div>}
        </div>
      </div>
    </div></section>
  );
}

/** The buyer makes the list: what is in the software, what we can add, and a line of their own. The list goes to WhatsApp. */
export function Build({ at, has }: { at: string; has?: W[] }) {
  const p = pitchOf(at)!, all = has ?? p.has!, name = adName(adOf(at)!);
  const [mine, set] = useState<string[]>(() => all.slice(0, 4).map((x) => x[0])), [own, write] = useState("");
  const on = (x: W) => mine.includes(x[0]), flip = (x: W) => set((m) => (on(x) ? m.filter((y) => y !== x[0]) : [...m, x[0]]));
  const take = all.filter(on), add = p.more.filter(on), left = all.length - take.length, note = own.trim();
  const send = (e: FormEvent) => { e.preventDefault(); go([t(`Hello EzyDream. I want: ${name}.`, `হ্যালো EzyDream, আমি "${name}" নিতে চাই।`), ...(take.length ? [t("I need:", "আমার লাগবে:"), ...take.map((x) => `- ${t(x)}`)] : []), ...(add.length ? [t("Please add:", "যোগ করতে হবে:"), ...add.map((x) => `- ${t(x)}`)] : []), ...(note ? [`${t("And", "আরও")}: ${note}`] : []), t("What does it cost?", "দাম কত হবে?")]); };
  const pick = (x: W, plus?: boolean) => <li key={x[0]}><button type="button" className={plus ? "plus" : ""} aria-pressed={on(x)} onClick={() => flip(x)}><i><Icon name="tick" size={13} weight="bold" /></i>{t(x)}</button></li>;
  return (
    <section className="build pale" id="build"><div className="wrap">
      <Head title={["Take what you need. Leave the rest.", "যা লাগবে নিন, বাকিটা বাদ দিন"]} text={["We ticked four to begin with. Change them as you like.", "শুরু করার জন্য চারটায় টিক দেওয়া আছে, নিজের মতো বদলে নিন।"]} />
      <form onSubmit={send}>
        <div className="picks">
          <h3>{has ? t("Already in it", "সফটওয়্যারে আছে") : t("What we often make", "সাধারণত যা যা থাকে")}</h3><ul>{all.map((x) => pick(x))}</ul>
          <h3>{has ? t("Not in the demo, we build it for you", "ডেমোতে নেই, চাইলে বানিয়ে দিই") : t("We add it when you want it", "চাইলে যোগ করে দিই")}</h3><ul>{p.more.map((x) => pick(x, true))}</ul>
          <label><b>{t("Something else?", "আরও কিছু লাগবে?")}</b><input value={own} onChange={(e) => write(e.target.value)} maxLength={200} placeholder={t("Write it as you would say it", "মুখে যেভাবে বলেন সেভাবেই লিখুন")} /></label>
        </div>
        <div className="mine">
          <h3>{t("Your list", "আপনার তালিকা")}</h3>
          <ul aria-live="polite">{take.map((x) => <li key={x[0]}><Icon name="tick" size={15} weight="bold" />{t(x)}</li>)}{add.map((x) => <li key={x[0]}><Icon name="wrench" size={15} />{t(x)}<em>{t("we build it", "বানিয়ে দেব")}</em></li>)}{note && <li><Icon name="wrench" size={15} /><span>{note}</span><em>{t("we talk about it", "কথা বলে নেব")}</em></li>}{!take.length && !add.length && !note && <li className="none">{t("Tick something on the list.", "তালিকা থেকে টিক দিন।")}</li>}</ul>
          {left > 0 && <p>{t(`You left out ${left}. They are not in your price.`, `${num(left)}টা বাদ দিয়েছেন। ওগুলোর দাম দিতে হবে না।`)}</p>}
          {has && <p className="sum"><b>{t(fromText(startOf(at)))}</b><span>{t("More people or branches cost a bit more.", "ইউজার বা শাখা বেশি হলে একটু বাড়ে।")}</span></p>}
          <button className="btn big gold" type="submit"><Icon name="whatsapp" size={20} weight="bold" />{t("Send the list, get a price", "তালিকা পাঠান, দাম জানুন")}</button>
          <small>{t("WhatsApp opens with your list in it. Asking costs nothing.", "WhatsApp খুলবে, তালিকা লেখাই থাকবে। দাম জানতে টাকা লাগে না।")}</small>
        </div>
      </form>
    </div></section>
  );
}

/** The demo is the simple version. What is missing gets built, checked and then handed over, and we put that in writing. */
export function InWriting({ at, own }: { at?: string; /** There is no live demo of it. */ own?: boolean }) {
  const more = pitchOf(at ?? "")?.more ?? [["Your own report", "নিজের মতো একটা রিপোর্ট"], ["Your own approval steps", "নিজের নিয়মে অনুমোদন"]] as W[];
  /** Websites and AI are made to order, so there is no demo to compare with. */
  const demo = !own && !pitchOf(at ?? "")?.has;
  const lines: W[] = [demo ? ["Everything you saw in the demo", "ডেমোতে যা দেখেছেন, সব"] : own ? ["Everything in the agreement", "চুক্তিতে যা লেখা, সব"] : pitchOf(at!)!.has![0]!, more[0]!, more[1]!, ["Old data brought over", "পুরোনো হিসাব তোলা হয়েছে"], ["Your people can use it", "আপনার লোকজন চালাতে পারছেন"]];
  return (
    <section className="word" id="promise"><div className="wrap">
      <div className="open">
        <div>{demo ? <Head title={["We kept the demo simple. Yours will be complete.", "ডেমো সহজ রেখেছি, আপনারটা হবে পুরো"]} text={["All features at once would only confuse you, so the demo has the work of every day. Something you need may be missing there. Tell us when you order. We build it, show it to you, and only then hand the software over.", "সব ফিচার একসাথে দেখালে মাথা ঘুরে যেত। তাই ডেমোতে রেখেছি শুধু রোজকার কাজ। আপনার দরকারি কিছু সেখানে না-ও থাকতে পারে। নেওয়ার সময় বলবেন। আমরা বানিয়ে, আপনাকে দেখিয়ে, তারপর বুঝিয়ে দেব।"]} /> : <Head title={["You check it. Then it is finished.", "আপনি মিলিয়ে নেবেন, তবেই কাজ শেষ"]} text={["We write down everything you ask for before we start. At the end we go through that list together, and you sign when every line is right.", "শুরুর আগে আপনার চাওয়াগুলো সব লিখে নিই। শেষে একসাথে বসে সেই তালিকা মেলাই। সব লাইন ঠিক থাকলে তবেই আপনি সই করবেন।"]} />}
          <a className="more" href={to("refund")}>{t("Read the rules", "নিয়মগুলো পড়ুন")}<Icon name="right" size={16} /></a></div>
        <figure className={at ? "" : "only-d"}><figcaption>{t("Sample", "নমুনা")}</figcaption><h3>{t("Handover list", "বুঝে নেওয়ার তালিকা")}</h3><ul>{lines.map((x, i) => <li key={x[0]}><i><Icon name="tick" size={14} weight="bold" /></i>{t(x)}{(i === 1 || i === 2) && <em>{t("made for you", "আপনার জন্য বানানো")}</em>}</li>)}</ul><p><span>{t("You sign last", "সবার শেষে আপনার সই")}</span></p></figure>
      </div>
      <h3 className="sure">{t("Four things that we guarantee in writing", "চারটা কথার গ্যারান্টি, লিখিত")}</h3>
      <ul className="four">{WORD.map((x) => <li key={x.name[0]}><Icon name={x.icon} size={24} /><b>{t(x.name)}</b><span>{t(x.text)}</span></li>)}</ul>
    </div></section>
  );
}

/** For everybody who does not find their work on this website. */
export function Unlisted() {
  const [text, write] = useState("");
  const send = (e: FormEvent) => { e.preventDefault(); go([t("Hello EzyDream. My work is not on your list.", "হ্যালো EzyDream, আমার কাজটা আপনাদের লিস্টে নেই।"), ...(text.trim() ? [`${t("What I do", "আমার কাজ")}: ${text.trim()}`] : []), t("Can you make software for it?", "এর জন্য সফটওয়্যার বানানো যাবে?")]); };
  return (
    <section className="unlisted"><div className="wrap"><div>
      <div><h2><Mark text={["Your work is not on our list? *Then we make it.*", "আপনার কাজটা লিস্টে নেই? *তাহলে বানিয়ে দেব।*"]} /></h2>
        <p>{t("These are not on our list either. Somebody told us how they work, and we made the software for them.", "এগুলোও আমাদের লিস্টে নেই। তবু যাঁরা নিজের কাজের কথা বলেছেন, তাঁদের জন্য বানিয়ে দিয়েছি।")}</p>
        <ul>{ASKED.map((x) => <li key={x.who}><Icon name={x.icon} size={20} /><span><b>{t(x.name)}</b>{x.who}</span></li>)}</ul></div>
      <form onSubmit={send}><label htmlFor="work">{t("What do you do?", "আপনার কাজটা কী?")}</label><textarea id="work" rows={3} maxLength={400} value={text} onChange={(e) => write(e.target.value)} placeholder={t("For example: I rent out generators and never know which one is back", "যেমন: জেনারেটর ভাড়া দিই, কোনটা ফেরত এলো হিসাব থাকে না")} />
        <button className="btn big gold" type="submit"><Icon name="whatsapp" size={20} weight="bold" />{t("Send it on WhatsApp", "WhatsApp-এ পাঠান")}</button><small>{t("We tell you what can be made and what it would cost. You do not have to order.", "কী বানানো যাবে আর কত লাগবে জানাব। অর্ডার দিতেই হবে এমন না।")}</small></form>
    </div></div></section>
  );
}

/** On the first page: why everybody gets something else. */
const SAME: { who: W; needs: W; not: W }[] = [
  { who: ["A corner shop", "পাড়ার দোকান"], needs: ["Bill, stock and dues", "বিল, স্টক আর বাকির হিসাব"], not: ["factory, projects, fleet", "ফ্যাক্টরি, প্রজেক্ট, গাড়ি"] },
  { who: ["A madrasah", "মাদ্রাসা"], needs: ["Fees, roll call and results", "বেতন, হাজিরা আর রেজাল্ট"], not: ["barcode, dealers, VAT forms", "বারকোড, ডিলার, ভ্যাট ফর্ম"] },
  { who: ["A small factory", "ছোট ফ্যাক্টরি"], needs: ["Materials, cost and wages", "কাঁচামাল, খরচ আর মজুরি"], not: ["tables, rooms, helpdesk", "টেবিল, রুম, টিকিট"] },
];
export const Fit = () => (
  <section className="fit"><div className="wrap">
    <div><h2><Mark text={["Many good programs are for sale. *How much of them would you use?*", "বাজারে ভালো সফটওয়্যার অনেক। *তার কতটুকু আপনার কাজে লাগবে?*"]} /></h2>
      <p>{t("Everybody gets the same big box, and everybody pays for all of it. We do it the other way: you tell us what you do, and your software has just that.", "সবাইকে একই বড় বাক্স ধরিয়ে দেওয়া হয়, দামও পুরোটার। আমরা উল্টো করি। আপনার কাজ শুনি, তারপর ঠিক সেটুকুই দিই।")}</p></div>
    <ul>{SAME.map((x) => <li key={x.who[0]}><b>{t(x.who)}</b><span>{t(x.needs)}</span><span className="not">{t("Left out:", "বাদ:")} {t(x.not)}</span></li>)}</ul>
  </div></section>
);
