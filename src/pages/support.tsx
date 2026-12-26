import { CONTACT } from "../content";
import { Icon } from "../icons";
import { num, t, to, type W } from "../lang";
import { chat, Head, tel } from "../shared";

const HOW: [W, W][] = [
  [["Tell us", "জানান"], ["Call or write on WhatsApp. For things that are not urgent, an email is fine.", "ফোন দিন বা WhatsApp করুন। তাড়া না থাকলে ইমেইলেও হবে।"]],
  [["We look at it", "আমরা দেখি"], ["We ask what we need to know and open the same page in your system.", "যা জানা দরকার জিজ্ঞেস করি, আর আপনার সিস্টেমের সেই পাতাটাই খুলে দেখি।"]],
  [["We solve it, or say when", "ঠিক করি, নয়তো সময় জানাই"], ["Small things on the phone. For bigger ones we tell you what we do and when.", "ছোট হলে ফোনেই। বড় হলে কী করছি আর কবে হবে জানিয়ে দিই।"]],
];
const WRITE: W[] = [["The name of your company", "কোম্পানির নাম"], ["Which page you were on", "কোন পাতায় ছিলেন"], ["What you pressed, and what happened", "কী চাপলেন, তারপর কী হলো"], ["A picture of the screen", "স্ক্রিনের একটা ছবি"]];
export default function Support() {
  const message = [t("Hello EzyDream support.", "হ্যালো EzyDream সাপোর্ট,"), `${t("Company", "কোম্পানি")}: `, `${t("Page", "কোন পাতা")}: `, `${t("What happened", "কী হয়েছে")}: `].join("\n");
  return (
    <>
      <section className="help top-one pale"><div className="wrap">
        <div><Head big title={["Something is not working?", "কোথাও আটকে গেছেন?"]} text={["Call us, day or night. If your shop cannot sell or your school cannot take a fee, always call, do not write.", "দিনে বা রাতে, ফোন দিন। দোকানে বিক্রি বা স্কুলে বেতন নেওয়া আটকে গেলে মেসেজ নয়, সোজা ফোন।"]} />
          <div className="row"><a className="btn big main" href={tel(CONTACT.phones[0]!)}><Icon name="phone" />{CONTACT.phones[0]}</a><a className="btn big" href={tel(CONTACT.phones[1]!)}><Icon name="phone" />{CONTACT.phones[1]}<small>{t(CONTACT.who[1]!)}</small></a><a className="btn big wa" href={chat(message)} target="_blank" rel="noreferrer"><Icon name="whatsapp" size={22} weight="bold" />{t("Write on WhatsApp", "WhatsApp করুন")}</a><a className="btn big" href={`mailto:${CONTACT.support}`}><Icon name="mail" />{CONTACT.support}</a></div>
          <ul className="when"><li><b>{t(CONTACT.help[0])}</b>{t(CONTACT.help[1])}</li>{CONTACT.hours.map(([d, h]) => <li key={d[0]}><b>{t(d)}</b>{t(h)}</li>)}</ul></div>
        <div className="note-card"><h2>{t("Write this, and it goes faster", "এগুলো লিখলে তাড়াতাড়ি হবে")}</h2><ol>{WRITE.map((x) => <li key={x[0]}><Icon name="tick" size={16} weight="bold" />{t(x)}</li>)}</ol><p>{t("Never send a password, not even to us.", "পাসওয়ার্ড কাউকে পাঠাবেন না, আমাদেরও না।")}</p></div>
      </div></section>
      <section className="steps"><div className="wrap"><Head title={["What happens then", "এরপর যা হয়"]} /><ol className="ruled">{HOW.map(([a, b], i) => <li key={a[0]}><i>{num(i + 1)}</i><b>{t(a)}</b><span>{t(b)}</span></li>)}</ol></div></section>
      <section className="pale"><div className="wrap"><p className="after"><span>{t("You are not our customer yet and only have a question?", "এখনো আমাদের কাস্টমার নন, শুধু প্রশ্ন আছে?")}</span><a className="btn main" href={to("faq")}>{t("Questions and answers", "প্রশ্ন ও উত্তর দেখুন")}</a></p></div></section>
    </>
  );
}
