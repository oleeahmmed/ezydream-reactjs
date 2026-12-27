import { BELIEFS, CLIENTS, CONTACT, LEADERS, PLACES, TEAM } from "../content";
import { Icon } from "../icons";
import { num, t, to, type W } from "../lang";
import { NAMES } from "../names";
import { Steps } from "../parts";
import { People } from "../people";
import { Head, tel } from "../shared";

const FACTS: [number, W][] = [[2015, ["Our first year", "আমাদের শুরু"]], [LEADERS.length + TEAM.reduce((n, g) => n + g.people.length, 0), ["People in the team", "জনের টিম"]], [PLACES.length, ["Countries we work for", "দেশে আমাদের কাজ"]], [NAMES.length, ["Systems you can try now", "সফটওয়্যার, এখনই চালিয়ে দেখা যায়"]]];
const Facts = () => <dl className="facts">{FACTS.map(([n, x]) => <div key={x[0]}><dd>{num(n)}</dd><dt>{t(x)}</dt></div>)}</dl>;
/** The part about us on the first page: who we are, where the office is, and the number to call. */
export const AboutUs = () => (
  <section className="here"><div className="wrap">
    <div className="we">
      <Head title={["In Mirpur since 2015, a phone call away", "২০১৫ থেকে মিরপুরে, এক ফোনের দূরত্বে"]} text={["We are a team in Dhaka. We have made software for factories, shops, the power board, a courier and a farm. You know who made your software, where our office is, and who picks up.", "আমরা ঢাকার একটা টিম। ফ্যাক্টরি, দোকান, বিদ্যুৎ উন্নয়ন বোর্ড, কুরিয়ার, এমনকি খামারের সফটওয়্যারও বানিয়েছি। কে বানাল, অফিস কোথায়, ফোন কে ধরবে, সবই আপনার জানা থাকবে।"]} />
      <ul>{LEADERS.slice(0, 3).map((p) => <li key={p.name}><i aria-hidden>{p.name.split(" ").map((x) => x[0]).join("")}</i><b>{p.name}</b><span>{t(p.role)}</span></li>)}</ul>
      <a className="btn main big" href={to("about")}>{t("Meet the team", "আমাদের টিম দেখুন")}<Icon name="right" size={17} weight="bold" /></a>
    </div>
    <a className="spot" href={CONTACT.map} target="_blank" rel="noreferrer">
      <svg viewBox="0 0 520 260" preserveAspectRatio="xMidYMid slice" aria-hidden><g className="blocks"><path d="M-10-10h150v84H-10zM166-10h128v84H166zM320-10h210v52L320 74zM-10 100h150v70H-10zM166 100h128v70H166zM320 102l210-34v102H320zM-10 196h150v80H-10zM166 196h128v80H166zM320 196h210v80H320z" /></g><path className="park" d="M178 112h104v46H178z" /></svg>
      <i className="pin" aria-hidden><Icon name="pin" size={26} weight="bold" /></i>
      <span><b>{t(CONTACT.street)}</b>{t(CONTACT.area)}<em>{t("Open the map", "ম্যাপ খুলুন")}<Icon name="out" size={16} weight="bold" /></em></span>
    </a>
    <a className="ring" href={tel(CONTACT.phones[0]!)}><i aria-hidden><Icon name="phone" size={26} weight="bold" /></i><span>{t(CONTACT.help[0])}<b>{CONTACT.phones[0]}</b>{t(CONTACT.help[1])}</span></a>
    <dl>{FACTS.slice(1).map(([n, x]) => <div key={x[0]}><dd>{num(n)}</dd><dt>{t(x)}</dt></div>)}</dl>
  </div></section>
);
export default function About() {
  return (
    <>
      <section className="story pale top-one">
        <div className="wrap">
          <div><Head big title={["We make software that people like to use", "আমরা এমন সফটওয়্যার বানাই যা সবাই চালাতে পারে"]} text={["Most of our work is ERP for large companies: factories, a garment maker, a construction company, the power board. We started in Dhaka in 2015. Shops, schools and small factories get software of the same quality from us, in simple words and at a price that fits.", "আমাদের কাজের বড় অংশ বড় কোম্পানির ERP: ফ্যাক্টরি, গার্মেন্টস, কনস্ট্রাকশন কোম্পানি, বিদ্যুৎ উন্নয়ন বোর্ড। ২০১৫ সালে ঢাকায় শুরু। একই মানের সফটওয়্যার দোকান, স্কুল আর ছোট ফ্যাক্টরিকেও দিই, সহজ কথায় আর সাধ্যের দামে।"]} /><div className="row"><a className="btn main big" href={to("demo")}><Icon name="play" size={16} weight="bold" />{t("See what we made", "যা বানিয়েছি চালিয়ে দেখুন")}</a><a className="btn big" href={to("contact")}>{t("Talk to us", "কথা বলুন")}</a></div></div>
          <Facts />
        </div>
      </section>
      <section className="beliefs"><div className="wrap"><Head title={["How we decide", "আমরা যেভাবে ভাবি"]} text={["Four rules that we keep to in every project.", "প্রতিটা কাজে এই চারটা কথা মানি।"]} /><dl>{BELIEFS.map((b) => <div key={b.name[0]}><dt>{t(b.name)}</dt><dd>{t(b.text)}</dd></div>)}</dl></div></section>
      <section className="pale"><div className="wrap"><Head title={["What we made, year by year", "কোন বছরে কী বানিয়েছি"]} text={["Some of the companies that trusted us.", "যাঁরা আমাদের উপর ভরসা করেছেন, তাঁদের কয়েকজন।"]} /><ol className="years slide">{CLIENTS.filter((c) => c.year).map((c) => <li key={c.name}><i>{num(c.year!)}</i><b>{c.name}</b><span>{t(c.work)}{c.place && `, ${t(c.place)}`}</span></li>)}</ol><a className="more" href={to("clients")}>{t("See all customers", "সব কাস্টমার দেখুন")}<Icon name="right" size={16} /></a></div></section>
      <section className="company"><div className="wrap"><Head title={["The people behind EzyDream", "EzyDream-এর মানুষেরা"]} text={["Some of them will answer your phone.", "আপনার ফোনটা এঁদেরই কেউ ধরবেন।"]} /><People /></div></section>
      <Steps />
      <section className="office pale"><div className="wrap"><div><Head title={["Come and see us", "অফিসে আসুন, চা খেয়ে যান"]} /><address>{t(CONTACT.street)}<br />{t(CONTACT.area)}</address><ul>{CONTACT.hours.map(([d, h]) => <li key={d[0]}>{t(d)}, {t(h)}</li>)}</ul></div><a className="btn big" href={CONTACT.map} target="_blank" rel="noreferrer"><Icon name="pin" />{t("Open the map", "ম্যাপ খুলুন")}</a></div></section>
    </>
  );
}
