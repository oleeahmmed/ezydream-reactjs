import { Large } from "../garments";
import { Icon } from "../icons";
import { t, to, type W } from "../lang";
import { adOf, DEMO, demoLink, NAMES, password } from "../names";
import { Rows } from "../phone";
import { fromText, startOf } from "../price";
import { art, ask, Copy, Head } from "../shared";

const NOTES: { icon: string; name: W; text: W }[] = [
  { icon: "monitor", name: ["It is the real software", "এটাই আসল সফটওয়্যার"], text: ["The same one that our customers use, filled with made-up bills, products and staff.", "কাস্টমাররা যা চালান সেটাই, ভিতরে বানানো বিল, পণ্য আর কর্মী দেওয়া আছে।"] },
  { icon: "wrench", name: ["We kept it simple", "ইচ্ছে করেই সহজ রাখা"], text: ["Something you need is missing? Tell us. We build it before we hand the software over.", "দরকারি কিছু পেলেন না? বলুন। বানিয়ে, তারপর বুঝিয়ে দেব।"] },
  { icon: "repeat", name: ["New every night", "প্রতি রাতে নতুন"], text: ["Change or delete what you like. At 4:00 in the morning everything is back.", "যা খুশি বদলান বা মুছুন। ভোর ৪টায় সব আগের মতো হয়ে যায়।"] },
  { icon: "chat", name: ["Nothing goes out", "বাইরে কিছু যায় না"], text: ["No email or message leaves the demo. Others can see what you type, so use no real names.", "ডেমো থেকে কোনো ইমেইল বা মেসেজ যায় না। অন্যরাও দেখতে পারে, তাই আসল নাম লিখবেন না।"] },
];

/** Everybody who can sign in: a system can have a second one, such as the teacher. */
const USERS = NAMES.flatMap((s) => [{ user: s.key, page: s.key, name: s.name }, ...(s.also ? [{ user: s.also[0], page: s.key, name: s.also[1] }] : [])]);
const n = NAMES.length;
export default function Demo() {
  return (
    <section className="demo">
      <div className="wrap">
        <Head big title={["Pick one and look inside", "একটা বেছে নিন, ভিতরে ঢুকে দেখুন"]} text={["One click and you are in. No account, no payment.", "এক ক্লিকেই ঢুকে যাবেন। অ্যাকাউন্ট বা টাকা, কিছুই লাগে না।"]} />
        <Large />
        <Rows open ads={NAMES.map((s) => adOf(s.key)!)} />
        <ul className="doors only-d">{NAMES.map((s) => <li key={s.key}><a href={demoLink(s.key)} target="_blank" rel="noreferrer"><img {...art(s.key)} sizes="290px" alt="" loading="lazy" decoding="async" /><b>{t(s.name)}</b><span>{t(s.line)}</span><small>{t(fromText(startOf(s.key)))}</small><em><Icon name="play" size={14} weight="bold" />{t("Open", "খুলুন")}</em></a></li>)}<li className="not-sure" style={{ "--four": 4 - (n % 4), "--three": 3 - (n % 3) } as React.CSSProperties}><button onClick={() => ask()}><Icon name="chat" size={30} /><b>{t("Which one is for me?", "কোনটা আমার জন্য?")}</b><span>{t("Tell the chat what you do. It opens the right one.", "চ্যাটে বলুন আপনি কী করেন, ঠিকটা খুলে দেবে।")}</span></button></li></ul>
        <ul className="ruled services notes">{NOTES.map((n) => <li key={n.name[0]}><Icon name={n.icon} size={22} /><b>{t(n.name)}</b><span>{t(n.text)}</span></li>)}</ul>
        <details className="card codes"><summary>{t("I want to type the user and the password myself", "ইউজার ও পাসওয়ার্ড নিজে লিখতে চাই")}<Icon name="down" size={16} /></summary>
          <p>{t("Open", "এই ঠিকানা খুলুন:")} <a href={DEMO} target="_blank" rel="noreferrer">{DEMO.replace("https://", "")}</a></p>
          <ul>{USERS.map((s) => <li key={s.user}><a href={to(s.page)}>{t(s.name)}</a><Copy text={s.user} what={t("user", "ইউজার")} /><Copy text={password(s.user)} what={t("password", "পাসওয়ার্ড")} /></li>)}</ul>
        </details>
      </div>
    </section>
  );
}
