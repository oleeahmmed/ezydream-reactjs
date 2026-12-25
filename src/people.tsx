import { LEADERS, TEAM } from "./content";

const letters = (n: string) => { const w = n.replace(/^Md\. /, "").replace(/ FCA$/, "").split(" "); return (w[0]![0]! + (w.length > 1 ? w[w.length - 1]![0]! : "")).toUpperCase(); };
const Person = ({ name, role }: { name: string; role: string }) => <li><i className="face" aria-hidden>{letters(name)}</i><span><b>{name}</b>{role}</span></li>;
export const People = () => (
  <div className="groups people slide">
    <div className="card"><h3>Leaders</h3><ul>{LEADERS.map((p) => <Person key={p.name} {...p} />)}</ul></div>
    {TEAM.map((t) => <div className="card" key={t.group}><h3>{t.group}</h3><ul>{t.people.map(([name, role]) => <Person key={name} name={name!} role={role!} />)}</ul></div>)}
  </div>
);
