import { CONTACT } from "../content";
import { Icon } from "../icons";
import { num, t, to, type W } from "../lang";
import { Live } from "../live";
import { Clients } from "../parts";
import { Before } from "../proof";
import { Head } from "../shared";
import { InWriting } from "../promise";

/** Good for any company, us too. The answers can all be checked. */
const CHECK: { q: W; why: W; a: W; go: [string, W] }[] = [
  { q: ["Where is your office? May I come today?", "অফিস কোথায়? আজ আসতে পারি?"], why: ["Who has no address cannot be found later.", "ঠিকানা না থাকলে পরে খুঁজেও পাবেন না।"], a: ["FIZ Tower, ground floor, Section 7, Mirpur. Come by, the tea is on us.", "FIZ টাওয়ার, নিচতলা, সেকশন ৭, মিরপুর। চলে আসুন, চা আমাদের তরফ থেকে।"], go: ["about", ["Our office and team", "আমাদের অফিস ও টিম"]] },
  { q: ["How long have you been doing this, and for whom?", "কত বছর ধরে করছেন, কাদের জন্য?"], why: ["Ask for names. Then call one of them.", "নাম চান। তারপর তাদের একজনকে ফোন দিন।"], a: ["Since 2015: factories, shops, a courier and the power board. The names are on this website.", "২০১৫ সাল থেকে। ফ্যাক্টরি, দোকান, কুরিয়ার, বিদ্যুৎ উন্নয়ন বোর্ড। নামগুলো এই ওয়েবসাইটেই আছে।"], go: ["clients", ["See our customers", "আমাদের কাস্টমার দেখুন"]] },
  { q: ["Which support is in the price?", "কোন সাপোর্ট দামের ভেতরে?"], why: ["\"No problem, we help you\" is not an answer.", "\"সমস্যা নাই, দেখব\" কোনো উত্তর না।"], a: ["The agreement says what is included, before you pay. You reach us 24 hours a day.", "চুক্তিতে লেখা থাকে, টাকা দেওয়ার আগেই। আর আমাদের পাবেন ২৪ ঘণ্টা।"], go: ["support", ["How support works", "সাপোর্ট যেভাবে পাবেন"]] },
  { q: ["Who brings my old data over?", "আমার পুরোনো ডেটা কে আনবে?"], why: ["Typing it again takes weeks, and mistakes come in.", "নতুন করে লিখতে সপ্তাহ যাবে, ভুলও হবে।"], a: ["We do, all of it. You compare the totals before you start.", "আমরাই আনব, পুরোটা। চালুর আগে আপনি যোগফল মিলিয়ে নেবেন।"], go: ["why#data", ["How we do it", "কীভাবে আনি দেখুন"]] },
  { q: ["May I try it before I pay?", "টাকা দেওয়ার আগে চালিয়ে দেখতে পারি?"], why: ["A video shows only what works.", "ভিডিওতে শুধু ভালোটুকুই দেখায়।"], a: ["Yes, now. The demo is open, without an account.", "এখনই পারেন। ডেমো খোলা আছে, অ্যাকাউন্ট লাগে না।"], go: ["demo", ["Open the demo", "ডেমো খুলুন"]] },
];
const MOVE: [string, W, W][] = [
  ["folder", ["You give us what you have", "যা আছে, দিন"], ["The old software, Excel files or the paper books.", "পুরোনো সফটওয়্যার, এক্সেল ফাইল বা হিসাবের খাতা।"]],
  ["repeat", ["We bring it over", "আমরা তুলে আনি"], ["Products, stock, customers, dues, suppliers and old bills.", "পণ্য, স্টক, কাস্টমার, বাকি, সাপ্লায়ার আর আগের বিল।"]],
  ["check", ["You compare the totals", "আপনি মিলিয়ে নিন"], ["The old and the new number stand next to each other. When they are the same, you start.", "পুরোনো আর নতুন যোগফল পাশাপাশি। মিললে তবেই চালু।"]],
];
export default function Why() {
  const note = [t("Before I buy software, I ask:", "সফটওয়্যার কেনার আগে জিজ্ঞেস করব:"), ...CHECK.map((c, i) => `${num(i + 1)}. ${t(c.q)}`)].join("\n");
  return (
    <>
      <Before big />
      <section className="check" id="check"><div className="wrap">
        <Head title={["Five questions for every software company, us too", "যেকোনো সফটওয়্যার কোম্পানিকে ৫টা প্রশ্ন, আমাদেরও"]} text={["Ask them before you pay. Whoever has nothing to hide answers at once.", "টাকা দেওয়ার আগে জিজ্ঞেস করুন। লুকানোর কিছু না থাকলে সাথে সাথেই উত্তর পাবেন।"]} />
        <ol>{CHECK.map((c, i) => <li key={c.q[0]}><i>{num(i + 1)}</i><div><h3>{t(c.q)}</h3><p>{t(c.why)}</p></div><div className="ours"><b>{t("Our answer", "আমাদের উত্তর")}</b><p>{t(c.a)}</p><a className="more" href={c.go[0].includes("#") ? "#data" : to(c.go[0])}>{t(c.go[1])}<Icon name={c.go[0].includes("#") ? "down" : "right"} size={16} /></a></div></li>)}</ol>
        <p className="after"><span>{t("Take the list with you when you talk to somebody else.", "অন্য কারও সাথে কথা বলতে গেলেও তালিকাটা সাথে রাখুন।")}</span><a className="btn" href={`https://wa.me/?text=${encodeURIComponent(note)}`} target="_blank" rel="noreferrer"><Icon name="whatsapp" />{t("Send the list to myself", "নিজের WhatsApp-এ রাখুন")}</a></p>
      </div></section>
      <section className="move" id="data"><div className="wrap">
        <Head title={["100% of your old data comes with you", "পুরোনো ডেটার ১০০% সাথে আসবে"]} text={["You change the software. The dues of ten years stay where they were.", "সফটওয়্যার বদলাবে, দশ বছরের বাকির হিসাব বদলাবে না।"]} />
        <ol>{MOVE.map(([icon, a, b]) => <li key={a[0]}><Icon name={icon} size={30} /><b>{t(a)}</b><span>{t(b)}</span></li>)}</ol>
      </div></section>
      <Live />
      <Clients title={["They checked us first", "এঁরা যাচাই করেই নিয়েছেন"]} text={["Do the same. Come to our office, open the demo, ask about our work.", "আপনিও করুন। অফিসে আসুন, ডেমো চালান, আমাদের কাজের খোঁজ নিন।"]} />
      <InWriting />
      <section className="office pale"><div className="wrap"><div><Head title={["Come and see us", "অফিসে আসুন, নিজের চোখে দেখুন"]} /><address>{t(CONTACT.street)}<br />{t(CONTACT.area)}</address><ul>{CONTACT.hours.map(([d, h]) => <li key={d[0]}>{t(d)}, {t(h)}</li>)}</ul></div><a className="btn big" href={CONTACT.map} target="_blank" rel="noreferrer"><Icon name="pin" />{t("Open the map", "ম্যাপ খুলুন")}</a></div></section>
    </>
  );
}
