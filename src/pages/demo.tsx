import { Icon } from "../icons";
import { DEMO, demoLink, NAMES, password } from "../names";
import { Copy, Head } from "../shared";

const NOTES = [
  { icon: "monitor", name: "It is the real software", text: "The same one that our customers use, with a made-up food company in it." },
  { icon: "repeat", name: "New every night", text: "Change or delete what you like. At 4:00 in the morning everything is back." },
  { icon: "chat", name: "Nothing goes out", text: "No email or message leaves the demo. Others can see what you type, so use no real names." },
];

export default function Demo() {
  return (
    <section className="demo">
      <div className="wrap">
        <Head big title="Try it now, for free" text="Pick a system and press Open. You are signed in by itself. Or type the user and the password yourself."><a className="btn main big" href={DEMO} target="_blank" rel="noreferrer">Open the demo<Icon name="out" size={18} /></a></Head>
        <div className="card users" role="table" aria-label="Users of the demo">
          {[0, 1].map((i) => <div className="th" role="row" key={i} aria-hidden={i > 0}><span role="columnheader">System</span><span role="columnheader">User</span><span role="columnheader">Password</span><span role="columnheader">Demo</span></div>)}
          {NAMES.map((s) => (
            <div role="row" key={s.key}>
              <a role="cell" href={`/${s.key}`}><Icon name={s.icon} size={20} /><b>{s.name}</b></a>
              <span role="cell" data-of="User"><Copy text={s.key} what="user" /></span><span role="cell" data-of="Password"><Copy text={password(s.key)} what="password" /></span>
              <span role="cell"><a className="btn" href={demoLink(s.key)} target="_blank" rel="noreferrer" aria-label={`Open the demo of ${s.name}`}>Open<Icon name="out" size={14} /></a></span>
            </div>
          ))}
        </div>
        <ul className="ruled services notes">{NOTES.map((n) => <li key={n.name}><Icon name={n.icon} size={22} /><b>{n.name}</b><span>{n.text}</span></li>)}</ul>
      </div>
    </section>
  );
}
