import { LEADERS, TEAM } from "./content";
import { t, type W } from "./lang";

const letters = (n: string) => { const w = n.replace(/^Md\. /, "").replace(/ FCA$/, "").split(" "); return (w[0]![0]! + (w.length > 1 ? w[w.length - 1]![0]! : "")).toUpperCase(); };
const Person = ({ name, role }: { name: string; role: W }) => <li><i className="face" aria-hidden>{letters(name)}</i><span><b>{name}</b>{t(role)}</span></li>;
export const People = () => (
  <div className="groups people slide">
    <div className="card"><h3>{t("Leaders", "নেতৃত্ব")}</h3><ul>{LEADERS.map((p) => <Person key={p.name} {...p} />)}</ul></div>
    {TEAM.map((g) => <div className="card" key={g.group[0]}><h3>{t(g.group)}</h3><ul>{g.people.map(([name, role]) => <Person key={name} name={name} role={role} />)}</ul></div>)}
  </div>
);
