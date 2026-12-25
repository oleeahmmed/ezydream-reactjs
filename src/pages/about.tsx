import { CLIENTS, CONTACT, LEADERS, PLACES, TEAM } from "../content";
import { Icon } from "../icons";
import { Steps } from "../parts";
import { People } from "../people";
import { Head } from "../shared";

const FACTS = [["2015", "Our first year"], [String(LEADERS.length + TEAM.reduce((n, t) => n + t.people.length, 0)), "People in the team"], [String(PLACES.length), "Countries we work for"], ["12", "Systems with a live demo"]];
export default function About() {
  return (
    <>
      <section className="story pale top-one">
        <div className="wrap">
          <div><Head big title="We make software that people like to use" text="Good software uses short words, needs few clicks, and comes with a person you can call. That is what we have made in Dhaka since 2015." /><a className="btn main big" href="/contact">Talk to us</a></div>
          <dl className="facts">{FACTS.map(([n, t]) => <div key={t}><dd>{n}</dd><dt>{t}</dt></div>)}</dl>
        </div>
      </section>
      <section><div className="wrap"><Head title="What we made, year by year" /><ol className="years slide">{CLIENTS.filter((c) => c.year).map((c) => <li key={c.name}><i>{c.year}</i><b>{c.name}</b><span>{c.work}{c.place && `, ${c.place}`}</span></li>)}</ol></div></section>
      <section className="company pale"><div className="wrap"><Head title="The people behind EzyDream" /><People /></div></section>
      <Steps />
      <section className="office pale"><div className="wrap"><div><Head title="Come and see us" /><address>{CONTACT.street}<br />{CONTACT.area}</address><ul>{CONTACT.hours.map(([d, h]) => <li key={d}>{d}, {h}</li>)}</ul></div><a className="btn big" href={CONTACT.map} target="_blank" rel="noreferrer"><Icon name="pin" />Open the map</a></div></section>
    </>
  );
}
