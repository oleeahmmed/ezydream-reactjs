import { CLIENTS, CONTACT, LEADERS, PLACES, TEAM } from "../content";
import { Icon } from "../icons";
import { num, t, to, type W } from "../lang";
import { Steps } from "../parts";
import { People } from "../people";
import { Head } from "../shared";

const FACTS: [number, W][] = [[2015, ["Our first year", "আমাদের শুরু"]], [LEADERS.length + TEAM.reduce((n, g) => n + g.people.length, 0), ["People in the team", "জনের টিম"]], [PLACES.length, ["Countries we work for", "দেশে আমাদের কাজ"]], [12, ["Systems with a live demo", "সফটওয়্যার, লাইভ ডেমোসহ"]]];
export default function About() {
  return (
    <>
      <section className="story pale top-one">
        <div className="wrap">
          <div><Head big title={["We make software that people like to use", "আমরা এমন সফটওয়্যার বানাই যা সবাই চালাতে পারে"]} text={["Good software uses short words, needs few clicks, and comes with a person you can call. That is what we have made in Dhaka since 2015.", "সহজ কথা, কম ক্লিক, আর দরকারে ফোন ধরার মতো মানুষ। ২০১৫ সাল থেকে ঢাকায় আমরা এটাই করছি।"]} /><a className="btn main big" href={to("contact")}>{t("Talk to us", "কথা বলুন")}</a></div>
          <dl className="facts">{FACTS.map(([n, x]) => <div key={x[0]}><dd>{num(n)}</dd><dt>{t(x)}</dt></div>)}</dl>
        </div>
      </section>
      <section><div className="wrap"><Head title={["What we made, year by year", "কোন বছরে কী বানিয়েছি"]} /><ol className="years slide">{CLIENTS.filter((c) => c.year).map((c) => <li key={c.name}><i>{num(c.year!)}</i><b>{c.name}</b><span>{t(c.work)}{c.place && `, ${t(c.place)}`}</span></li>)}</ol></div></section>
      <section className="company pale"><div className="wrap"><Head title={["The people behind EzyDream", "EzyDream-এর মানুষেরা"]} /><People /></div></section>
      <Steps />
      <section className="office pale"><div className="wrap"><div><Head title={["Come and see us", "অফিসে আসুন"]} /><address>{t(CONTACT.street)}<br />{t(CONTACT.area)}</address><ul>{CONTACT.hours.map(([d, h]) => <li key={d[0]}>{t(d)}, {t(h)}</li>)}</ul></div><a className="btn big" href={CONTACT.map} target="_blank" rel="noreferrer"><Icon name="pin" />{t("Open the map", "ম্যাপ খুলুন")}</a></div></section>
    </>
  );
}
