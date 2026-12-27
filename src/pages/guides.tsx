import { GUIDES } from "../guides";
import { Icon } from "../icons";
import { t, to } from "../lang";
import { Head } from "../shared";

export default function Guides() {
  return (
    <section className="guides pale"><div className="wrap">
      <Head big title={["Guides", "গাইড"]} text={["Read this before you spend money on software. It helps you also when you buy somewhere else.", "সফটওয়্যারে টাকা খরচের আগে পড়ুন। অন্য কোথাও থেকে কিনলেও কাজে লাগবে।"]} />
      <ul>{GUIDES.map((g) => <li key={g.key}><a className="card" href={to(g.key)}><Icon name={g.icon} size={30} /><b>{t(g.title)}</b><span>{t(g.text)}</span><small>{t(g.day)}</small></a></li>)}</ul>
    </div></section>
  );
}
